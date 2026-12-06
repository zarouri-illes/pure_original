"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, Trash2, ArrowRight, AlertTriangle } from "lucide-react";
import { formatMoney } from "@/lib/utils";
import { useToast } from "@/components/providers/ToastProvider";
import { EmptyBagMark } from "@/components/brand/Marks";
import { updateCartItemAction, removeCartItemAction } from "@/app/actions/cart";

type CartItem = {
  id: string;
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

type CartData = {
  items: CartItem[];
  count: number;
  subtotal: number;
  issues: string[];
};

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [data, setData] = useState<CartData | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/cart", { cache: "no-store" });
      setData(await response.json());
    } catch {
      setData({ items: [], count: 0, subtotal: 0, issues: [] });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      void load();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, load]);

  async function changeQuantity(item: CartItem, next: number) {
    const result = await updateCartItemAction(item.id, next);
    if (!result.ok) toast(result.message, "error");
    await load();
    window.dispatchEvent(new CustomEvent("cart:update"));
  }

  async function remove(item: CartItem) {
    const result = await removeCartItemAction(item.id);
    if (result.ok) toast(result.message);
    await load();
    window.dispatchEvent(new CustomEvent("cart:update"));
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] bg-black/75"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.aside
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-line bg-charcoal"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 260 }}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <p className="eyebrow text-lg">YOUR BAG</p>
                <h2 className="display text-2xl">
                  {data?.count ?? 0} {data?.count === 1 ? "PIECE" : "PIECES"}
                </h2>
              </div>
              <button onClick={onClose} aria-label="Close bag" className="text-muted hover:text-chalk">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5">
              {loading && !data && <p className="py-10 text-center text-sm text-muted">Opening your bag…</p>}
              {data && data.items.length === 0 && (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <EmptyBagMark className="h-36 w-36" />
                  <p className="hand mt-4 text-3xl text-mustard">Nothing in here yet.</p>
                  <p className="mt-1 max-w-xs text-sm text-muted">The good stuff doesn&apos;t stay on the rack long.</p>
                  <Link href="/shop" onClick={onClose} className="btn-primary mt-6">
                    START SHOPPING
                  </Link>
                </div>
              )}
              {data?.items.map((item) => (
                <div key={item.id} className="flex gap-4 border-b border-line py-4">
                  <Link href={`/product/${item.productSlug}`} onClick={onClose} className="relative h-24 w-20 shrink-0 overflow-hidden bg-[#e8e6e1]">
                    <Image src={item.image} alt={item.productName} fill sizes="80px" className="object-cover" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link href={`/product/${item.productSlug}`} onClick={onClose} className="line-clamp-2 text-sm font-semibold text-chalk hover:text-mustard">
                      {item.productName}
                    </Link>
                    {item.variantName && <p className="mt-0.5 text-xs text-muted">Size: {item.variantName}</p>}
                    {!item.available && <p className="mt-1 text-xs text-danger">No longer available</p>}
                    {item.exceedsStock && item.available && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-danger">
                        <AlertTriangle size={12} /> Only {item.stock} left
                      </p>
                    )}
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="flex items-center border border-line">
                        <button
                          onClick={() => changeQuantity(item, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-muted hover:text-mustard"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => changeQuantity(item, item.quantity + 1)}
                          aria-label="Increase quantity"
                          disabled={item.quantity >= item.stock}
                          className="p-1.5 text-muted hover:text-mustard disabled:opacity-30"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <p className="text-sm font-bold text-mustard">{formatMoney(item.lineTotal)}</p>
                    </div>
                  </div>
                  <button onClick={() => remove(item)} aria-label={`Remove ${item.productName}`} className="self-start text-muted hover:text-danger">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            {data && data.items.length > 0 && (
              <div className="border-t border-line p-5">
                {data.issues.length > 0 && (
                  <p className="mb-3 flex gap-2 text-xs text-danger">
                    <AlertTriangle size={14} className="shrink-0" />
                    <span>{data.issues[0]}</span>
                  </p>
                )}
                <div className="mb-1 flex items-center justify-between text-sm text-muted">
                  <span>Subtotal</span>
                  <span className="font-bold text-chalk">{formatMoney(data.subtotal)}</span>
                </div>
                <p className="mb-4 text-xs text-muted">Shipping calculated at checkout.</p>
                <Link href="/checkout" onClick={onClose} className="btn-primary w-full">
                  GO TO CHECKOUT <ArrowRight size={16} />
                </Link>
                <Link href="/cart" onClick={onClose} className="btn-outline mt-2 w-full">
                  VIEW FULL BAG
                </Link>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
