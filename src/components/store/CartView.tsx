"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, Trash2, AlertTriangle, ArrowRight, ArrowLeft } from "lucide-react";
import { cn, formatMoney } from "@/lib/utils";
import { updateCartItemAction, removeCartItemAction } from "@/app/actions/cart";
import { useToast } from "@/components/providers/ToastProvider";
import { EmptyBagMark } from "@/components/brand/Marks";

export type CartViewItem = {
  id: string;
  productId: string;
  productName: string;
  productSlug: string;
  image: string;
  variantName: string | null;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  stock: number;
  available: boolean;
  exceedsStock: boolean;
};

export function CartView({
  items,
  subtotal,
  issues,
  currency,
  freeShippingThreshold,
  flatRate,
}: {
  items: CartViewItem[];
  subtotal: number;
  issues: string[];
  currency: string;
  freeShippingThreshold: number;
  flatRate: number;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [currentItems, setCurrentItems] = useState(items);
  const [currentSubtotal, setCurrentSubtotal] = useState(subtotal);
  const [currentIssues, setCurrentIssues] = useState(issues);
  const [pending, startTransition] = useTransition();

  async function refresh() {
    const response = await fetch("/api/cart", { cache: "no-store" });
    const data = await response.json();
    setCurrentItems(data.items);
    setCurrentSubtotal(data.subtotal);
    setCurrentIssues(data.issues);
    window.dispatchEvent(new CustomEvent("cart:update"));
    router.refresh();
  }

  async function changeQuantity(id: string, quantity: number) {
    startTransition(async () => {
      const result = await updateCartItemAction(id, quantity);
      if (!result.ok) toast(result.message, "error");
      await refresh();
    });
  }

  async function remove(id: string) {
    startTransition(async () => {
      const result = await removeCartItemAction(id);
      if (result.ok) toast(result.message);
      await refresh();
    });
  }

  if (currentItems.length === 0) {
    return (
      <div className="flex flex-col items-center border border-dashed border-line px-6 py-20 text-center">
        <EmptyBagMark className="h-48 w-48" />
        <h2 className="display mt-4 text-3xl">YOUR BAG IS EMPTY</h2>
        <p className="mt-3 max-w-md text-sm text-muted">Every piece is one-of-one. The rack moves fast — go find something worth keeping.</p>
        <Link href="/shop" className="btn-primary mt-8"><ArrowRight size={16} /> START SHOPPING</Link>
      </div>
    );
  }

  const shippingEstimate = currentSubtotal >= freeShippingThreshold && freeShippingThreshold > 0 ? 0 : flatRate;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
      <div>
        {currentIssues.length > 0 && (
          <div className="mb-6 flex gap-3 border border-danger/40 bg-danger/10 p-4 text-sm text-danger">
            <AlertTriangle size={18} className="shrink-0" />
            <div>
              <p className="font-semibold">Please review your bag</p>
              <ul className="mt-1 list-disc pl-4 text-xs">
                {currentIssues.map((issue) => <li key={issue}>{issue}</li>)}
              </ul>
            </div>
          </div>
        )}

        <div className="divide-y divide-line border-y border-line">
          {currentItems.map((item) => (
            <div key={item.id} className="flex gap-4 py-5 sm:gap-6">
              <Link href={`/product/${item.productSlug}`} className="relative h-32 w-24 shrink-0 overflow-hidden bg-[#e8e6e1] sm:h-40 sm:w-32">
                <Image src={item.image} alt={item.productName} fill sizes="128px" className="object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link href={`/product/${item.productSlug}`} className="text-base font-semibold text-chalk hover:text-mustard">{item.productName}</Link>
                    {item.variantName && <p className="mt-1 text-xs uppercase tracking-wider text-muted">Size: {item.variantName}</p>}
                    <p className="mt-1 text-xs text-muted">{formatMoney(item.unitPrice, currency)} each</p>
                    {!item.available && <p className="mt-2 text-xs text-danger">No longer available</p>}
                  </div>
                  <button onClick={() => remove(item.id)} disabled={pending} aria-label={`Remove ${item.productName}`} className="text-muted hover:text-danger"><Trash2 size={18} /></button>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="flex items-center border border-line">
                    <button onClick={() => changeQuantity(item.id, item.quantity - 1)} aria-label="Decrease" className="p-2 text-muted hover:text-mustard"><Minus size={14} /></button>
                    <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                    <button onClick={() => changeQuantity(item.id, item.quantity + 1)} disabled={item.quantity >= item.stock} aria-label="Increase" className="p-2 text-muted hover:text-mustard disabled:opacity-30"><Plus size={14} /></button>
                  </div>
                  <p className="text-lg font-bold text-mustard">{formatMoney(item.lineTotal, currency)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Link href="/shop" className="mt-6 inline-flex items-center gap-2 text-sm text-muted hover:text-mustard"><ArrowLeft size={16} /> CONTINUE SHOPPING</Link>
      </div>

      <aside className="h-fit border border-line bg-charcoal p-6 lg:sticky lg:top-28">
        <h2 className="display text-2xl text-chalk">ORDER SUMMARY</h2>
        <div className="mt-6 space-y-3 border-b border-line pb-6 text-sm">
          <div className="flex justify-between text-muted"><span>Subtotal</span><span className="text-chalk">{formatMoney(currentSubtotal, currency)}</span></div>
          <div className="flex justify-between text-muted"><span>Shipping</span><span className="text-chalk">{freeShippingThreshold > 0 && currentSubtotal >= freeShippingThreshold ? "Free" : "Calculated at checkout"}</span></div>
          <div className="flex justify-between text-muted"><span>Discount</span><span>Applied at checkout</span></div>
        </div>
        <div className="mt-6 flex items-baseline justify-between">
          <span className="text-sm font-semibold uppercase tracking-wider text-chalk">Estimated total</span>
          <span className="display text-2xl text-mustard">{formatMoney(currentSubtotal + shippingEstimate, currency)}</span>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-muted">Final total is confirmed at checkout after shipping and any discount are applied.</p>
        {freeShippingThreshold > 0 && currentSubtotal < freeShippingThreshold && (
          <div className="mt-6 border border-line p-3 text-xs text-muted">
            Add <strong className="text-mustard">{formatMoney(freeShippingThreshold - currentSubtotal, currency)}</strong> to unlock free shipping.
          </div>
        )}
        <Link href="/checkout" className={cn("btn-primary mt-6 w-full py-4", currentIssues.length > 0 && "opacity-60")}>
          {currentIssues.length > 0 ? "REVIEW BAG FIRST" : "PROCEED TO CHECKOUT"} <ArrowRight size={16} />
        </Link>
        <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-muted">
          <span className="h-1.5 w-1.5 rotate-45 bg-mustard" /> Secure checkout · stock rechecked
        </div>
      </aside>
    </div>
  );
}
