import { getCategories } from "@/lib/products";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function AdminProductNewPage() {
  const categories = await getCategories(false);
  return (
    <div className="max-w-5xl">
      <ProductForm categories={categories.map((category) => ({ name: category.name, slug: category.slug }))} />
    </div>
  );
}
