"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { formatMoney } from "@/lib/utils";
import { EmptyBagMark } from "@/components/brand/Marks";

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, count, subtotal, updateQuantity, removeItem } = useCart();
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  useEffect(() => { if (open) { const handler = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); }; window.addEventListener("keydown", handler); return () => window.removeEventListener("keydown", handler); } }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] bg-black/75" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-line bg-charcoal" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 260 }} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Panier">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <p className="eyebrow text-lg">TON PANIER</p>
                <h2 className="display text-2xl">{count} PIÈCE{count > 1 ? "S" : ""}</h2>
              </div>
              <button onClick={onClose} aria-label="Fermer le panier" className="text-muted hover:text-chalk"><X size={24} /></button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-5 py-12 text-center">
                <EmptyBagMark className="h-36 w-36" />
                <p className="hand mt-4 text-3xl text-mustard">Rien pour l&apos;instant.</p>
                <p className="mt-1 max-w-xs text-sm text-muted">Ton panier est vide.</p>
                <Link href="/catalogue" onClick={onClose} className="btn-primary mt-6">VOIR LE CATALOGUE</Link>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                  {items.map((item) => (
                    <div key={item.key} className="flex gap-3 border-b border-line pb-4 last:border-0">
                      <Link href={`/product/${item.slug}`} onClick={onClose} className="relative h-24 w-20 shrink-0 overflow-hidden rounded border border-line bg-ink">
                        <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <Link href={`/product/${item.slug}`} onClick={onClose} className="line-clamp-2 text-sm font-bold text-chalk hover:text-mustard">
                            {item.name}
                          </Link>
                          <button onClick={() => removeItem(item.key)} aria-label={`Retirer ${item.name}`} className="shrink-0 text-muted hover:text-danger">
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <p className="mt-0.5 text-xs text-muted">
                          {item.variantName ? `Taille ${item.variantName} · ` : ""}{formatMoney(item.unitPrice, "DZD")}
                        </p>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <div className="flex items-center border border-line">
                            <button onClick={() => updateQuantity(item.key, item.quantity - 1)} disabled={item.quantity <= 1} aria-label="Diminuer la quantité" className="px-2.5 py-1.5 text-chalk hover:text-mustard disabled:opacity-40">
                              <Minus size={13} />
                            </button>
                            <span className="min-w-8 text-center text-xs font-bold">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.key, item.quantity + 1)} disabled={item.quantity >= item.maxStock} aria-label="Augmenter la quantité" className="px-2.5 py-1.5 text-chalk hover:text-mustard disabled:opacity-40">
                              <Plus size={13} />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-chalk">{formatMoney(item.unitPrice * item.quantity, "DZD")}</span>
                        </div>
                        {item.quantity >= item.maxStock && item.maxStock > 0 && (
                          <p className="mt-1 text-[10px] uppercase tracking-wider text-mustard">Stock max atteint ({item.maxStock})</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 border-t border-line bg-ink/40 px-5 py-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">Sous-total</span>
                    <span className="text-lg font-bold text-chalk">{formatMoney(subtotal, "DZD")}</span>
                  </div>
                  <p className="text-[11px] text-muted">Frais de livraison calculés à l&apos;étape suivante. Paiement à la livraison uniquement.</p>
                  <Link href="/checkout" onClick={onClose} className="btn-primary w-full justify-center py-3">
                    <ShoppingBag size={16} /> PASSER COMMANDE
                  </Link>
                  <button type="button" onClick={onClose} className="block w-full text-center text-xs font-bold uppercase tracking-wider text-muted hover:text-chalk">
                    Continuer mes achats
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
