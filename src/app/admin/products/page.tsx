import { getAllProducts, getCategories } from "@/lib/products";
import { ProductsTable } from "@/components/admin/ProductsTable";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const [products, categories] = await Promise.all([getAllProducts(), getCategories(false)]);
  return (
    <ProductsTable
      products={products}
      categories={categories.map((category) => ({ name: category.name, slug: category.slug }))}
    />
  );
}
