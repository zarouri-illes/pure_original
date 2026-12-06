import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { AdminPageHeader } from "@/components/admin/AdminUI";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      include: { images: { orderBy: { sortOrder: "asc" } }, variants: { orderBy: { sortOrder: "asc" } } },
    }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, name: true } }),
  ]);
  if (!product) notFound();

  return (
    <>
      <AdminPageHeader eyebrow="the catalogue" title="EDIT PRODUCT" description={`Editing “${product.name}”. Changes are live as soon as you save.`} />
      <ProductForm
        categories={categories}
        initial={{
          id: product.id,
          name: product.name,
          slug: product.slug,
          description: product.description,
          price: product.price,
          compareAtPrice: product.compareAtPrice,
          condition: product.condition,
          brand: product.brand ?? "",
          color: product.color ?? "",
          style: product.style ?? "",
          tags: product.tags,
          categoryId: product.categoryId ?? "",
          status: product.status,
          featured: product.featured,
          sizeMode: product.sizeMode,
          stockQuantity: product.stockQuantity,
          sku: product.sku ?? "",
          seoTitle: product.seoTitle ?? "",
          seoDescription: product.seoDescription ?? "",
          lowStockThreshold: product.lowStockThreshold,
          images: product.images.map((image) => ({ imageUrl: image.imageUrl, altText: image.altText ?? "" })),
          variants: product.variants.map((variant) => ({
            id: variant.id,
            name: variant.name,
            stockQuantity: variant.stockQuantity,
            priceOverride: variant.priceOverride ? (variant.priceOverride / 100).toFixed(2) : "",
            sku: variant.sku ?? "",
          })),
        }}
      />
    </>
  );
}
