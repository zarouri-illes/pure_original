import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ExternalLink, Eye, Star } from "lucide-react";
import { getCategories, getProductById, totalStock } from "@/lib/products";
import { getStoreSettings } from "@/lib/settings";
import { cn, formatDate, formatDateTime, formatMoney } from "@/lib/utils";
import { CONDITION_LABELS } from "@/lib/constants";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

const STATUS_LABELS: Record<string, string> = {
  PUBLISHED: "Publié",
  DRAFT: "Brouillon",
  HIDDEN: "Masqué",
  ARCHIVED: "Archivé",
};

export default async function AdminProductEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, categories, store] = await Promise.all([
    getProductById(id),
    getCategories(false),
    getStoreSettings(),
  ]);

  if (!product) {
    return (
      <div className="max-w-4xl">
        <div className="flex items-center gap-3">
          <Link href="/admin/products" className="p-2 text-chalk/60 transition-colors hover:text-mustard">
            <ArrowLeft size={18} />
          </Link>
          <div>
            <p className="eyebrow text-sm uppercase tracking-[0.14em] text-muted">Catalogue</p>
            <h1 className="display inline-block text-2xl underline-mark sm:text-3xl">Produit introuvable</h1>
          </div>
        </div>
        <p className="mt-6 text-muted">Aucun produit n&apos;existe avec cet identifiant.</p>
        <Link href="/admin/products" className="btn-outline mt-6 text-sm">Retour aux produits</Link>
      </div>
    );
  }

  const stock = totalStock(product);
  const statusClass =
    product.status === "PUBLISHED" ? "border-green/40 bg-green/10 text-green"
    : product.status === "DRAFT" ? "border-mustard/40 bg-mustard/10 text-mustard"
    : "border-line bg-surface text-muted";

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0 max-w-5xl">
        <ProductForm
          product={product}
          categories={categories.map((category) => ({ name: category.name, slug: category.slug }))}
        />
      </div>

      <aside className="space-y-4 xl:sticky xl:top-6 xl:self-start">
        <div className="surface-card overflow-hidden">
          <div className="relative aspect-[4/3] w-full bg-charcoal">
            <Image
              src={product.images[0]?.imageUrl ?? "/images/products/rack-neutral.jpg"}
              alt={product.name}
              fill
              sizes="320px"
              className="object-cover"
            />
            <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
              <span className={cn("rounded border px-2 py-1 text-[10px] font-black uppercase tracking-wider backdrop-blur", statusClass)}>
                {STATUS_LABELS[product.status] ?? product.status}
              </span>
              {product.featured && (
                <span className="inline-flex items-center gap-1 rounded border border-mustard bg-mustard px-2 py-1 text-[10px] font-black uppercase tracking-wider text-ink">
                  <Star size={11} className="fill-current" /> Mis en avant
                </span>
              )}
            </div>
          </div>
          <div className="space-y-4 p-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-mustard">{product.category?.name ?? "Sans catégorie"}</p>
              <h2 className="display mt-1 text-xl leading-tight text-chalk">{product.name}</h2>
              <p className="mt-1 truncate text-xs text-muted">/{product.slug}</p>
            </div>

            <div className="flex flex-wrap items-end gap-2 border-y border-line py-3">
              <p className={cn("text-2xl font-bold leading-none", product.compareAtPrice && product.compareAtPrice > product.price ? "text-danger" : "text-mustard")}>
                {formatMoney(product.price, store.currency)}
              </p>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <p className="text-sm text-muted line-through">{formatMoney(product.compareAtPrice, store.currency)}</p>
              )}
            </div>

            <dl className="space-y-2 text-xs">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Stock total</dt>
                <dd className={cn("font-bold", stock === 0 ? "text-danger" : stock <= product.lowStockThreshold ? "text-mustard" : "text-success")}>
                  {stock === 0 ? "Rupture" : `${stock} pièce(s)`}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Seuil de stock bas</dt>
                <dd className="text-chalk">{product.lowStockThreshold}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">État</dt>
                <dd className="text-chalk">{CONDITION_LABELS[product.condition] ?? product.condition}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Marque</dt>
                <dd className="text-chalk">{product.brand || "—"}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Image(s)</dt>
                <dd className="text-chalk">{product.images.length}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Créé le</dt>
                <dd className="text-chalk">{formatDate(product.createdAt)}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Modifié le</dt>
                <dd className="text-chalk">{formatDateTime(product.updatedAt)}</dd>
              </div>
            </dl>

            {product.variants.length > 0 && (
              <div className="border-t border-line pt-3">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted">Stock par taille</p>
                <div className="flex flex-wrap gap-1.5">
                  {product.variants.map((variant) => (
                    <span
                      key={variant.id}
                      className={cn(
                        "rounded border px-2 py-1 text-[11px] font-bold",
                        variant.stockQuantity === 0 ? "border-danger/40 bg-danger/10 text-danger" : "border-line bg-ink/40 text-chalk",
                      )}
                    >
                      {variant.name} · {variant.stockQuantity}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.status === "PUBLISHED" ? (
              <Link href={`/product/${product.slug}`} target="_blank" className="btn-primary w-full justify-center text-xs">
                <Eye size={15} /> Voir sur la boutique <ExternalLink size={13} />
              </Link>
            ) : (
              <p className="rounded border border-dashed border-line px-3 py-2 text-center text-[11px] text-muted">
                Ce produit n&apos;est pas visible sur la boutique tant qu&apos;il n&apos;est pas publié.
              </p>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
