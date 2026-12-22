import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getProductById } from "@/lib/products";
import { ProductEditForm } from "./form";

export default async function AdminProductEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return (
      <div className="max-w-4xl py-10 text-center">
        <div className="flex items-center gap-3">
          <Link href="/admin/products" className="p-2 text-chalk/60 hover:text-mustard transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <div>
            <p className="eyebrow text-sm uppercase tracking-[0.14em] text-muted">Catalogue</p>
            <h1 className="display text-2xl sm:text-3xl underline-mark inline-block">Produit introuvable</h1>
          </div>
        </div>
        <p className="mt-6 text-muted">Aucun produit n&apos;existe avec cet identifiant.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/products" className="p-2 text-chalk/60 hover:text-mustard transition-colors">
          <ArrowLeft size={18} />
        </Link>
        <div>
          <p className="eyebrow text-sm uppercase tracking-[0.14em] text-muted">Catalogue</p>
          <h1 className="display text-2xl sm:text-3xl underline-mark inline-block">Modifier le produit</h1>
        </div>
      </div>

      <ProductEditForm product={product} />
    </div>
  );
}
