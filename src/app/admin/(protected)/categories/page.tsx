import { prisma } from "@/lib/db";
import { AdminPageHeader } from "@/components/admin/AdminUI";
import { CategoryManager } from "@/components/admin/CategoryManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "Categories" };

export default async function AdminCategoriesPage() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  return (
    <>
      <AdminPageHeader eyebrow="organisation" title="CATEGORIES" description="Create, reorder and hide categories. The storefront updates instantly." />
      <CategoryManager
        categories={categories.map((category) => ({
          id: category.id,
          name: category.name,
          slug: category.slug,
          description: category.description,
          imageUrl: category.imageUrl,
          sortOrder: category.sortOrder,
          isActive: category.isActive,
          count: category._count.products,
        }))}
      />
    </>
  );
}
