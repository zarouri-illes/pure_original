import { prisma } from "@/lib/db";
import { AdminPageHeader } from "@/components/admin/AdminUI";
import { CollectionManager } from "@/components/admin/CollectionManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "Collections" };

export default async function AdminCollectionsPage() {
  const [collections, products] = await Promise.all([
    prisma.collection.findMany({
      include: { products: { select: { productId: true }, orderBy: { sortOrder: "asc" } } },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    }),
    prisma.product.findMany({ where: { status: "PUBLISHED" }, select: { id: true, name: true }, orderBy: { name: "asc" } }),
  ]);
  return (
    <>
      <AdminPageHeader eyebrow="curation" title="COLLECTIONS" description="Group pieces into drops, edits and themed collections." />
      <CollectionManager
        products={products}
        collections={collections.map((collection) => ({
          id: collection.id,
          name: collection.name,
          slug: collection.slug,
          description: collection.description,
          imageUrl: collection.imageUrl,
          sortOrder: collection.sortOrder,
          isActive: collection.isActive,
          productIds: collection.products.map((entry) => entry.productId),
        }))}
      />
    </>
  );
}
