"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, Heart, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { cn, formatMoney } from "@/lib/utils";
import { useToast } from "@/components/providers/ToastProvider";

type Variant = { id: string; name: string; priceOverride: number | null; stockQuantity: number };
type Product = {
  id: string; name: string; slug: string; description: string; price: number; compareAtPrice: number | null; sku: string | null; stockQuantity: number; lowStockThreshold: number;
  sizeMode: "NONE" | "SINGLE" | "MULTIPLE"; singleSize: string | null; condition: string; brand: string | null; color: string | null; material: string | null; measurements: string | null; era: string | null; careNotes: string | null;
  category: { name: string; slug: string } | null; variants: Variant[]; featured: boolean;
};

export function ProductPurchase({ product, saved }: { product: Product; saved: boolean }) {
  const { toast } = useToast();
  const [variantId, setVariantId] = useState<string | null>(product.sizeMode === "MULTIPLE" ? product.variants.find((v) => v.stockQuantity > 0)?.id ?? null : null);
  const [quantity, setQuantity] = useState(1);
  const [isSaved, setIsSaved] = useState(saved);

  const activeVariant = product.variants.find((v) => v.id === variantId) ?? null;
  const stock = product.sizeMode === "MULTIPLE" ? (activeVariant?.stockQuantity ?? 0) : product.stockQuantity;
  const soldOut = stock <= 0;
  const unitPrice = activeVariant?.priceOverride ?? product.price;
  const selectedSize = product.sizeMode === "MULTIPLE" && !activeVariant;
  const canAdd = !soldOut && !selectedSize;

  function add() {
    if (selectedSize) { toast("Khtar taille lwel.", "error"); return; }
    toast("Added to bag (demo).", "success");
  }
  function toggleFavorite() { setIsSaved((v) => !v); toast(isSaved ? "Removed from saved." : "Saved.", "success"); }

  return (
    <div id="buy">
      <div className="flex items-start justify-between gap-4">
        <div>
          {product.category && <Link href={`/category/${product.category.slug}`} className="text-[11px] font-bold uppercase tracking-[0.16em] text-mustard hover:underline">{product.category.name}</Link>}
          <h1 className="display mt-2 text-4xl leading-none text-chalk sm:text-5xl">{product.name}</h1>
        </div>
        {product.featured && <span className="yellow-strip shrink-0 px-3 py-1 text-[9px] font-black uppercase tracking-wider text-ink">RARE FIND</span>}
      </div>
      <div className="mt-5 flex items-end gap-3">
        <p className={cn("text-3xl font-bold", product.compareAtPrice && product.compareAtPrice > product.price ? "text-danger" : "text-mustard")}>{formatMoney(unitPrice, "DZD")}</p>
        {product.compareAtPrice && product.compareAtPrice > product.price && <p className="pb-1 text-lg text-muted line-through">{formatMoney(product.compareAtPrice, "DZD")}</p>}
      </div>
      <p className="mt-1 text-[11px] uppercase tracking-wider text-muted">Prix f DZD</p>
      <p className={cn("mt-4 flex items-center gap-2 text-sm font-semibold", soldOut ? "text-danger" : stock <= product.lowStockThreshold ? "text-mustard" : "text-success")}>
        <span className={cn("h-2 w-2 rotate-45", soldOut ? "bg-danger" : stock <= product.lowStockThreshold ? "bg-mustard" : "bg-success")} />
        {soldOut ? "Mchat (sold out)" : stock <= product.lowStockThreshold ? `B9a ghir ${stock}` : "Kayna"}
      </p>
      <div className="mt-6 border-t border-line pt-6"><p className="text-sm leading-relaxed text-muted">{product.description}</p></div>
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-6 text-sm">
        <Detail label="Condition" value={product.condition} />
        {product.brand && <Detail label="Brand" value={product.brand} />}
        {product.color && <Detail label="Couleur" value={product.color} />}
        {product.material && <Detail label="Matière" value={product.material} />}
        {product.era && <Detail label="Era" value={product.era} />}
        {product.measurements && <Detail label="Mesures" value={product.measurements} />}
        {product.sku && <Detail label="Ref" value={product.sku} />}
      </dl>
      {product.sizeMode !== "NONE" && (
        <div className="mt-7">
          <div className="mb-3 flex items-center justify-between"><p className="field-label mb-0">Taille</p><span className="text-xs text-muted">{activeVariant?.name ?? (product.singleSize || "Khtar taille")}</span></div>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((variant) => {
              const disabled = variant.stockQuantity <= 0;
              return <button key={variant.id} onClick={() => { setVariantId(variant.id); setQuantity(1); }} disabled={disabled} aria-pressed={variantId === variant.id} className={cn("relative min-w-12 border px-4 py-2.5 text-sm font-bold transition-all", disabled ? "cursor-not-allowed border-line text-muted/40 line-through" : variantId === variant.id ? "border-mustard bg-mustard text-ink" : "border-line text-chalk hover:border-mustard hover:text-mustard")}>{variant.name}</button>;
            })}
            {product.sizeMode === "SINGLE" && product.singleSize && <span className="border border-mustard bg-mustard px-4 py-2.5 text-sm font-bold text-ink">{product.singleSize}</span>}
          </div>
        </div>
      )}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <div className="flex items-center border border-line">
          <button aria-label="Decrease quantity" className="px-3 py-3 text-chalk hover:text-mustard disabled:opacity-40" disabled={quantity <= 1} onClick={() => setQuantity((q) => Math.max(1, q - 1))}><Minus size={16} /></button>
          <span className="min-w-10 text-center text-sm font-bold">{quantity}</span>
          <button aria-label="Increase quantity" className="px-3 py-3 text-chalk hover:text-mustard disabled:opacity-40" disabled={soldOut || quantity >= Math.max(1, stock)} onClick={() => setQuantity((q) => Math.min(stock || 1, q + 1))}><Plus size={16} /></button>
        </div>
        <button onClick={add} disabled={!canAdd} className="btn-primary flex-1 py-3.5">{soldOut ? "SOLD OUT" : "ZID L SAC"}</button>
        <button onClick={toggleFavorite} aria-label="Save" className={cn("flex h-[52px] w-[52px] items-center justify-center border transition-colors", isSaved ? "border-mustard text-mustard" : "border-line text-muted hover:border-mustard hover:text-mustard")}><Heart size={20} className={cn(isSaved && "fill-current")} /></button>
      </div>
      <div className="mt-8 grid gap-3 border-t border-line pt-6 text-sm text-muted sm:grid-cols-3">
        <div className="flex items-center gap-2"><Truck size={16} className="text-mustard" /> Livraison l&apos;Algerie</div>
        <div className="flex items-center gap-2"><RotateCcw size={16} className="text-mustard" /> 7 jours retour</div>
        <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-mustard" /> Khlas 3la la livraison</div>
      </div>
      {product.careNotes && <div className="mt-6 border border-line p-4 text-sm text-muted"><p className="field-label">3naya</p><p className="mt-2">{product.careNotes}</p></div>}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return <div><dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">{label}</dt><dd className="mt-1 text-chalk">{value}</dd></div>;
}
