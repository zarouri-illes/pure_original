"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, Heart, ShoppingBag, Check, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { cn, formatMoney } from "@/lib/utils";
import type { ProductWithRelations } from "@/types";
import { addToCartAction } from "@/app/actions/cart";
import { toggleWishlistAction } from "@/app/actions/customer";
import { useToast } from "@/components/providers/ToastProvider";

export function ProductPurchase({
  product,
  saved,
}: {
  product: ProductWithRelations;
  saved: boolean;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [pending, startTransition] = useTransition();
  const [variantId, setVariantId] = useState<string | null>(
    product.sizeMode === "MULTIPLE" ? product.variants.find((variant) => variant.stockQuantity > 0)?.id ?? null : null,
  );
  const [quantity, setQuantity] = useState(1);
  const [isSaved, setIsSaved] = useState(saved);

  const variants = product.variants;
  const activeVariant = variants.find((variant) => variant.id === variantId) ?? null;
  const stock = product.sizeMode === "MULTIPLE"
    ? activeVariant?.stockQuantity ?? 0
    : product.stockQuantity;
  const soldOut = stock <= 0;
  const unitPrice = activeVariant?.priceOverride ?? product.price;

  const selectedSize = product.sizeMode === "MULTIPLE" && !activeVariant;
  const canAdd = !soldOut && !selectedSize && !pending;

  function add() {
    if (!canAdd) {
      if (selectedSize) toast("Choose a size first.", "error");
      return;
    }
    startTransition(async () => {
      const result = await addToCartAction(product.id, variantId, quantity);
      if (result.ok) {
        toast(result.message);
        window.dispatchEvent(new CustomEvent("cart:update", { detail: result.count }));
        window.dispatchEvent(new CustomEvent("cart:open"));
        router.refresh();
      } else {
        toast(result.message, "error");
      }
    });
  }

  function toggleFavorite() {
    startTransition(async () => {
      const result = await toggleWishlistAction(product.id);
      if (!result.ok) {
        toast(result.message, "error");
        if (!result.ok && result.message.includes("Sign in")) router.push("/login?next=/shop");
        return;
      }
      setIsSaved(result.saved);
      toast(result.message);
    });
  }

  return (
    <div id="buy">
      <div className="flex items-start justify-between gap-4">
        <div>
          {product.category && (
            <Link href={`/category/${product.category.slug}`} className="text-[11px] font-bold uppercase tracking-[0.16em] text-mustard hover:underline">
              {product.category.name}
            </Link>
          )}
          <h1 className="display mt-2 text-4xl leading-none text-chalk sm:text-5xl">{product.name}</h1>
        </div>
        {product.featured && <span className="yellow-strip shrink-0 px-3 py-1 text-[9px] font-black uppercase tracking-wider text-ink">RARE FIND</span>}
      </div>

      <div className="mt-5 flex items-end gap-3">
        <p className={cn("text-3xl font-bold", product.compareAtPrice && product.compareAtPrice > product.price ? "text-danger" : "text-mustard")}>
          {formatMoney(unitPrice, "TND")}
        </p>
        {product.compareAtPrice && product.compareAtPrice > product.price && (
          <p className="pb-1 text-lg text-muted line-through">{formatMoney(product.compareAtPrice, "TND")}</p>
        )}
      </div>
      <p className="mt-1 text-[11px] uppercase tracking-wider text-muted">Price includes all taxes</p>

      <p className={cn("mt-4 flex items-center gap-2 text-sm font-semibold", soldOut ? "text-danger" : stock <= product.lowStockThreshold ? "text-mustard" : "text-success")}>
        <span className={cn("h-2 w-2 rotate-45", soldOut ? "bg-danger" : stock <= product.lowStockThreshold ? "bg-mustard" : "bg-success")} />
        {soldOut ? "Sold out" : stock <= product.lowStockThreshold ? `Only ${stock} left` : "In stock"}
      </p>

      <div className="mt-6 border-t border-line pt-6">
        <p className="text-sm leading-relaxed text-muted">{product.description}</p>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-6 text-sm">
        <Detail label="Condition" value={product.condition} />
        {product.brand && <Detail label="Brand" value={product.brand} />}
        {product.color && <Detail label="Colour" value={product.color} />}
        {product.style && <Detail label="Style" value={product.style} />}
        {product.sku && <Detail label="Reference" value={product.sku} />}
      </dl>

      {product.sizeMode !== "NONE" && (
        <div className="mt-7">
          <div className="mb-3 flex items-center justify-between">
            <p className="field-label mb-0">Size</p>
            <span className="text-xs text-muted">{(variants.find((v) => v.id === variantId)?.name) ?? "Select a size"}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {variants.map((variant) => {
              const disabled = variant.stockQuantity <= 0;
              return (
                <button
                  key={variant.id}
                  onClick={() => {
                    setVariantId(variant.id);
                    setQuantity(1);
                  }}
                  disabled={disabled}
                  aria-pressed={variantId === variant.id}
                  className={cn(
                    "relative min-w-12 border px-4 py-2.5 text-sm font-bold transition-all",
                    disabled
                      ? "cursor-not-allowed border-line text-muted/40 line-through"
                      : variantId === variant.id
                        ? "border-mustard bg-mustard text-ink"
                        : "border-line text-chalk hover:border-mustard hover:text-mustard",
                  )}
                >
                  {variant.name}
                  {variant.priceOverride && variant.priceOverride !== product.price && (
                    <span className="absolute -right-1 -top-2 bg-danger px-1 text-[8px] text-white">SALE</span>
                  )}
                </button>
              );
            })}
          </div>
          {product.sizeMode === "SINGLE" && variants[0] && (
            <p className="mt-2 text-xs text-muted">This is a one-off piece in size {variants[0].name}.</p>
          )}
          {selectedSize && <p className="field-error">Please select a size.</p>}
        </div>
      )}

      <div className="mt-7 flex items-center gap-4">
        <div className="flex items-center border border-line">
          <button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity" className="p-3 text-muted hover:text-mustard"><Minus size={15} /></button>
          <span className="w-8 text-center text-sm font-bold">{quantity}</span>
          <button onClick={() => setQuantity((value) => Math.min(Math.max(stock, 1), value + 1))} aria-label="Increase quantity" disabled={quantity >= Math.max(stock, 1)} className="p-3 text-muted hover:text-mustard disabled:opacity-30"><Plus size={15} /></button>
        </div>
        <button onClick={add} disabled={!canAdd} className="btn-primary flex-1 py-4 text-sm">
          {soldOut ? "SOLD OUT" : pending ? "ADDING…" : "ADD TO BAG"}
          {!soldOut && <ShoppingBag size={17} />}
        </button>
        <button
          onClick={toggleFavorite}
          aria-label={isSaved ? "Remove from favourites" : "Save to favourites"}
          className={cn("flex h-[52px] w-[52px] shrink-0 items-center justify-center border border-line transition-colors hover:border-mustard", isSaved && "border-mustard")}
        >
          <Heart size={20} className={cn(isSaved ? "fill-mustard text-mustard" : "text-chalk")} />
        </button>
      </div>

      <div className="mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-3">
        {[
          { icon: Truck, title: "Shipping", text: "Calculated at checkout" },
          { icon: RotateCcw, title: "Returns", text: "See our returns page" },
          { icon: ShieldCheck, title: "Authentic", text: "Hand-checked piece" },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-start gap-2 text-xs text-muted">
            <Icon size={16} className="mt-0.5 shrink-0 text-mustard" />
            <span><strong className="block font-semibold text-chalk">{title}</strong>{text}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-2 text-[11px] text-muted">
        <Check size={14} className="text-success" />
        Secure checkout · Stock checked before dispatch
      </div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-wider text-muted">{label}</dt>
      <dd className="mt-0.5 font-medium capitalize text-chalk">{value}</dd>
    </div>
  );
}
