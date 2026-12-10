"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, Heart, Truck, RotateCcw, ShieldCheck, ChevronDown } from "lucide-react";
import { cn, formatMoney } from "@/lib/utils";
import { useToast } from "@/components/providers/ToastProvider";
import { StarBurstMark, SwooshMark } from "@/components/brand/Marks";

type Variant = { id: string; name: string; priceOverride: number | null; stockQuantity: number };
type Product = {
  id: string; name: string; slug: string; description: string; price: number; compareAtPrice: number | null; sku: string | null; stockQuantity: number; lowStockThreshold: number;
  sizeMode: "NONE" | "SINGLE" | "MULTIPLE"; singleSize: string | null; condition: string; brand: string | null; color: string | null; material: string | null; measurements: string | null; era: string | null; careNotes: string | null;
  category: { name: string; slug: string } | null; variants: Variant[]; featured: boolean;
};

const conditionLabels: Record<string, string> = {
  LIKE_NEW: "Like new — pre-worn & washed",
  GOOD: "Good — pre-worn & washed",
  VINTAGE: "Vintage — pre-worn & washed",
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
  const discount = product.compareAtPrice && product.compareAtPrice > product.price ? Math.round((1 - product.price / product.compareAtPrice) * 100) : null;

  function add() {
    if (selectedSize) { toast("Please select a size first.", "error"); return; }
    toast("Added to bag (demo).", "success");
  }
  function toggleFavorite() { setIsSaved((v) => !v); toast(isSaved ? "Removed from saved." : "Saved.", "success"); }

  const details: { label: string; value: string | null | undefined }[] = [
    { label: "Condition", value: conditionLabels[product.condition] ?? product.condition },
    { label: "Brand", value: product.brand },
    { label: "Colour", value: product.color },
    { label: "Material", value: product.material },
    { label: "Era", value: product.era },
    { label: "Measurements", value: product.measurements },
    { label: "Reference", value: product.sku },
  ];

  return (
    <div id="buy" className="flex flex-col">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          {product.category && (
            <Link href={`/category/${product.category.slug}`} className="text-[11px] font-bold uppercase tracking-[0.16em] text-mustard hover:underline">
              {product.category.name}
            </Link>
          )}
          <h1 className="display mt-2 break-words text-4xl leading-[0.95] text-chalk sm:text-5xl">{product.name}</h1>
          <SwooshMark className="mt-3 h-3 w-32 opacity-70" />
        </div>
        <span className="relative shrink-0">
          <span className="yellow-strip inline-block px-3 py-1 text-[9px] font-black uppercase tracking-wider text-ink">
            {conditionLabels[product.condition] ?? product.condition}
          </span>
          {product.featured && <StarBurstMark className="absolute -right-4 -top-4 h-7 w-7 rotate-12" />}
        </span>
      </div>

      <div className="mt-6 flex flex-wrap items-end gap-3">
        <p className={cn("text-4xl font-bold leading-none", product.compareAtPrice && product.compareAtPrice > product.price ? "text-danger" : "text-mustard")}>
          {formatMoney(unitPrice, "DZD")}
        </p>
        {product.compareAtPrice && product.compareAtPrice > product.price && (
          <p className="pb-1 text-lg text-muted line-through">{formatMoney(product.compareAtPrice, "DZD")}</p>
        )}
        {discount && <span className="mb-1 bg-danger px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-chalk">-{discount}%</span>}
      </div>
      <p className="mt-1 text-[11px] uppercase tracking-wider text-muted">Prices in DZD · one-of-one piece · pre-worn &amp; washed</p>

      <p className={cn("mt-4 flex items-center gap-2 text-sm font-semibold", soldOut ? "text-danger" : stock <= product.lowStockThreshold ? "text-mustard" : "text-success")}>
        <span className={cn("h-2 w-2 rotate-45", soldOut ? "bg-danger" : stock <= product.lowStockThreshold ? "bg-mustard" : "bg-success")} />
        {soldOut ? "Sold out" : stock <= product.lowStockThreshold ? `Only ${stock} left` : "In stock — ready to wear"}
      </p>
      <p className="mt-2 inline-flex items-center gap-2 border border-mustard/40 bg-mustard/10 px-3 py-1.5 text-xs font-semibold text-mustard">
        Already worn in &amp; professionally washed — feels brand new.
      </p>

      <p className="mt-6 border-t border-line pt-6 text-sm leading-relaxed text-muted">{product.description}</p>

      {product.sizeMode !== "NONE" && (
        <div className="mt-7">
          <div className="mb-3 flex items-center justify-between">
            <p className="field-label mb-0">Size</p>
            <span className="text-xs text-muted">{activeVariant?.name ?? (product.singleSize || "Select a size")}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((variant) => {
              const disabled = variant.stockQuantity <= 0;
              return (
                <button
                  key={variant.id}
                  onClick={() => { setVariantId(variant.id); setQuantity(1); }}
                  disabled={disabled}
                  aria-pressed={variantId === variant.id}
                  className={cn(
                    "relative min-w-12 border px-4 py-2.5 text-sm font-bold transition-all",
                    disabled ? "cursor-not-allowed border-line text-muted/40 line-through" :
                    variantId === variant.id ? "border-mustard bg-mustard text-ink" : "border-line text-chalk hover:border-mustard hover:text-mustard",
                  )}
                >
                  {variant.name}
                </button>
              );
            })}
            {product.sizeMode === "SINGLE" && product.singleSize && (
              <span className="border border-mustard bg-mustard px-4 py-2.5 text-sm font-bold text-ink">{product.singleSize}</span>
            )}
          </div>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-stretch gap-3">
        <div className="flex items-center border border-line">
          <button aria-label="Decrease quantity" className="px-3 py-3 text-chalk hover:text-mustard disabled:opacity-40" disabled={quantity <= 1} onClick={() => setQuantity((q) => Math.max(1, q - 1))}><Minus size={16} /></button>
          <span className="min-w-10 text-center text-sm font-bold">{quantity}</span>
          <button aria-label="Increase quantity" className="px-3 py-3 text-chalk hover:text-mustard disabled:opacity-40" disabled={soldOut || quantity >= Math.max(1, stock)} onClick={() => setQuantity((q) => Math.min(stock || 1, q + 1))}><Plus size={16} /></button>
        </div>
        <button onClick={add} disabled={!canAdd} className="btn-primary min-w-0 flex-1 py-3.5">{soldOut ? "SOLD OUT" : "ADD TO BAG"}</button>
        <button onClick={toggleFavorite} aria-label="Save" className={cn("flex w-[54px] shrink-0 items-center justify-center border transition-colors", isSaved ? "border-mustard text-mustard" : "border-line text-muted hover:border-mustard hover:text-mustard")}>
          <Heart size={20} className={cn(isSaved && "fill-current")} />
        </button>
      </div>

      <div className="mt-8 grid gap-3 border-y border-line py-5 text-sm text-muted sm:grid-cols-3">
        <div className="flex items-center gap-2"><Truck size={16} className="text-mustard" /> Delivery across Algeria</div>
        <div className="flex items-center gap-2"><RotateCcw size={16} className="text-mustard" /> 7-day returns</div>
        <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-mustard" /> Pay on delivery</div>
      </div>

      <div className="mt-6 divide-y divide-line border border-line">
        <Accordion title="Piece details" defaultOpen>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
            {details.filter((d) => d.value).map((d) => (
              <div key={d.label}>
                <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">{d.label}</dt>
                <dd className="mt-1 text-chalk">{d.value}</dd>
              </div>
            ))}
          </dl>
        </Accordion>
        {product.careNotes && (
          <Accordion title="Care">
            <p className="text-sm leading-relaxed text-muted">{product.careNotes} This piece has already been worn in and washed before dispatch, so it arrives clean and feeling brand new.</p>
          </Accordion>
        )}
        <Accordion title="Shipping & returns">
          <p className="text-sm leading-relaxed text-muted">
            Prepared within 1–3 business days. Every piece is washed and checked before dispatch, so it arrives clean and feeling brand new. Cash on delivery available. Returns accepted within 7 days if the piece doesn&apos;t match its description.
          </p>
        </Accordion>
      </div>
    </div>
  );
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      <button onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex w-full items-center justify-between px-4 py-4 text-left">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-chalk">{title}</span>
        <ChevronDown size={16} className={cn("text-mustard transition-transform", open && "rotate-180")} />
      </button>
      {open && <div className="px-4 pb-5">{children}</div>}
    </div>
  );
}
