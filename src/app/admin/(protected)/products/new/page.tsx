import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { AdminPageHeader } from "@/components/admin/AdminUI";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return { title: "New product" };
}

export default async function NewProductPage() {
  const categories = await prisma.category.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, name: true } });
  return (
    <>
      <AdminPageHeader eyebrow="the catalogue" title="NEW PRODUCT" description="Add a piece to the rack. It stays hidden until you publish it." />
      <ProductForm
        categories={categories}
        initial={{
          name: "", slug: "", description: "", price: 0, compareAtPrice: null,
          condition: "Excellent", brand: "", color: "", style: "", tags: "", categoryId: "",
          status: "DRAFT", featured: false, sizeMode: "NONE", stockQuantity: 1, sku: "",
          seoTitle: "", seoDescription: "", lowStockThreshold: 3, images: [], variants: [],
        }}
      />
    </>
  );
}
