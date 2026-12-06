import Link from "next/link";
import { prisma } from "@/lib/db";
import { AdminPageHeader, StatusBadge } from "@/components/admin/AdminUI";
import { ProductRowActions, ProductThumb, ProductPrice } from "@/components/admin/ProductRowActions";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "Products" };

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; category?: string; saved?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim();
  const products = await prisma.product.findMany({
    where: {
      ...(q
        ? { OR: [{ name: { contains: q } }, { sku: { contains: q } }, { tags: { contains: q } }] }
        : {}),
      ...(params.status ? { status: params.status } : {}),
      ...(params.category ? { categoryId: params.category } : {}),
    },
    include: {
      images: { where: { isPrimary: true }, take: 1 },
      category: true,
      variants: { select: { stockQuantity: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  const categories = await prisma.category.findMany({ orderBy: { sortOrder: "asc" } });

  const rows = products.map((product) => ({
    id: product.id,
    name: product.name,
    slug: product.slug,
    price: product.price,
    status: product.status,
    featured: product.featured,
    stock: product.sizeMode === "MULTIPLE" ? product.variants.reduce((sum, v) => sum + v.stockQuantity, 0) : product.stockQuantity,
    image: product.images[0]?.imageUrl ?? null,
    category: product.category?.name ?? "—",
    updated: product.updatedAt.toISOString(),
  }));

  return (
    <>
      <AdminPageHeader
        eyebrow="the catalogue"
        title="PRODUCTS"
        description={`${rows.length} products in this view. Changes appear on the storefront immediately.`}
        action={<Link href="/admin/products/new" className="btn-primary">+ ADD PRODUCT</Link>}
      />

      {params.saved && <p className="mb-5 border border-success/40 bg-success/10 p-3 text-xs text-success">Product saved.</p>}

      <form method="get" className="mb-5 flex flex-wrap gap-2">
        <input name="q" defaultValue={q ?? ""} placeholder="Search name, SKU, tag…" className="field max-w-xs py-2 text-xs" />
        <select name="status" defaultValue={params.status ?? ""} className="field max-w-[150px] py-2 text-xs">
          <option value="">All statuses</option>
          <option value="PUBLISHED">Published</option>
          <option value="DRAFT">Draft</option>
          <option value="ARCHIVED">Archived</option>
        </select>
        <select name="category" defaultValue={params.category ?? ""} className="field max-w-[200px] py-2 text-xs">
          <option value="">All categories</option>
          {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
        </select>
        <button className="btn-outline btn-sm">FILTER</button>
        <Link href="/admin/products" className="btn-outline btn-sm">CLEAR</Link>
      </form>

      <div className="surface-card overflow-x-auto">
        <table className="w-full min-w-[880px] text-left text-xs">
          <thead className="border-b border-line text-[10px] uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Updated</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((product) => (
              <tr key={product.id} className="hover:bg-surface/50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <ProductThumb product={product} />
                    <div className="min-w-0">
                      <Link href={`/admin/products/${product.id}`} className="block truncate font-semibold text-chalk hover:text-mustard">{product.name}</Link>
                      <p className="truncate text-[10px] text-muted">/{product.slug}{product.featured ? " · ★ featured" : ""}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted">{product.category}</td>
                <td className="px-4 py-3"><ProductPrice cents={product.price} /></td>
                <td className={`px-4 py-3 font-semibold ${product.stock <= 0 ? "text-danger" : product.stock <= 3 ? "text-mustard" : "text-chalk"}`}>{product.stock}</td>
                <td className="px-4 py-3"><StatusBadge value={product.status} /></td>
                <td className="px-4 py-3 text-muted">{formatDate(product.updated)}</td>
                <td className="px-4 py-3"><ProductRowActions product={product} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="p-10 text-center text-sm text-muted">No products match your filters.</p>}
      </div>
    </>
  );
}
