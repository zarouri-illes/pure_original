"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2, MapPin, Phone, ShieldCheck, Truck, User } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { createOrder } from "@/actions/checkout";
import { WILAYAS } from "@/lib/constants";
import { cn, formatMoney } from "@/lib/utils";

type CheckoutClientProps = {
  shippingFlatRate: number;
  freeShippingThreshold: number;
  codEnabled: boolean;
  currency: string;
};

const inputClass = "w-full rounded border border-line bg-charcoal px-3 py-2.5 text-sm text-chalk focus:border-mustard focus:outline-none";
const labelClass = "mb-2 block text-xs font-bold uppercase tracking-wider text-muted";

export function CheckoutClient({ shippingFlatRate, freeShippingThreshold, codEnabled, currency }: CheckoutClientProps) {
  const { items, subtotal, hydrated, clearCart } = useCart();
  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    wilaya: "",
    shippingAddress: "",
    customerNote: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ orderNumber: string; orderId: string; total: number; count: number; name: string } | null>(null);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shipping = subtotal >= freeShippingThreshold && freeShippingThreshold > 0 ? 0 : shippingFlatRate;
  const total = subtotal + shipping;

  function update(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError(null);
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    if (!codEnabled) {
      setError("Le paiement à la livraison est temporairement désactivé.");
      return;
    }
    if (items.length === 0) {
      setError("Votre panier est vide.");
      return;
    }
    setSubmitting(true);
    try {
      const snapshot = { total, count: itemCount, name: form.customerName };
      const result = await createOrder({
        ...form,
        paymentMethod: "COD",
        discountCode: "",
        items: items.map((item) => ({
          productId: item.productId,
          variantId: item.variantId,
          quantity: item.quantity,
        })),
      });
      if (!result.ok || !result.orderNumber) {
        setError(result.message);
        return;
      }
      setSuccess({ orderNumber: result.orderNumber, orderId: result.orderId ?? "", ...snapshot });
      clearCart();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("Impossible d'enregistrer la commande pour le moment. Vérifie ta connexion et réessaie.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="site-container py-12 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <div className="surface-card p-6 text-center sm:p-10">
            <CheckCircle2 size={44} className="mx-auto text-success" />
            <p className="eyebrow mt-4 text-lg text-mustard">Commande confirmée</p>
            <h1 className="display mt-2 text-3xl text-chalk sm:text-4xl">MERCI {success.name.toUpperCase()} !</h1>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
              Ta commande <span className="font-bold text-chalk">{success.orderNumber}</span> a bien été enregistrée. Nous te contacterons au numéro indiqué pour confirmer la livraison.
            </p>
            <div className="mx-auto mt-6 grid max-w-md gap-3 rounded border border-line bg-ink/40 p-4 text-left text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-muted">Pièces</span>
                <span className="font-bold text-chalk">{success.count}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted">Paiement</span>
                <span className="font-bold text-chalk">À la livraison (espèces)</span>
              </div>
              <div className="flex justify-between gap-4 border-t border-line pt-3">
                <span className="text-muted">Montant à préparer</span>
                <span className="text-lg font-bold text-mustard">{formatMoney(success.total, currency)}</span>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/catalogue" className="btn-primary text-sm">CONTINUER MES ACHATS</Link>
              <Link href="/" className="btn-outline text-sm">RETOUR À L&apos;ACCUEIL</Link>
            </div>
            {success.orderId && (
              <p className="mt-6 text-[11px] text-muted">Référence à conserver : {success.orderId}</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (!hydrated) {
    return (
      <div className="site-container py-16">
        <p className="text-center text-sm text-muted">Chargement de ton panier…</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="site-container py-12 sm:py-16">
        <div className="mx-auto max-w-xl surface-card p-8 text-center">
          <p className="eyebrow text-lg text-mustard">Commande</p>
          <h1 className="display mt-2 text-3xl text-chalk">TON PANIER EST VIDE</h1>
          <p className="mt-3 text-sm text-muted">Ajoute une veste ou une doudoune avant de passer commande.</p>
          <Link href="/catalogue" className="btn-primary mt-6 text-sm">VOIR LE CATALOGUE</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="site-container py-8 sm:py-12">
      <Link href="/catalogue" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted hover:text-mustard">
        <ArrowLeft size={15} /> Continuer mes achats
      </Link>
      <div className="mt-4">
        <p className="eyebrow text-lg text-mustard">Commande</p>
        <h1 className="display text-3xl text-chalk sm:text-5xl">FINALISER MA COMMANDE</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">Renseigne tes coordonnées de livraison. Le paiement se fait uniquement en espèces à la réception de la commande.</p>
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <form onSubmit={handleSubmit} className="surface-card space-y-6 p-5 sm:p-6">
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <User size={17} className="text-mustard" />
              <h2 className="display text-lg text-chalk">Tes coordonnées</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="checkout-name">Nom complet *</label>
                <input id="checkout-name" className={inputClass} value={form.customerName} onChange={(e) => update("customerName", e.target.value)} placeholder="Prénom et nom" autoComplete="name" required />
              </div>
              <div>
                <label className={labelClass} htmlFor="checkout-phone">Téléphone *</label>
                <input id="checkout-phone" type="tel" className={inputClass} value={form.customerPhone} onChange={(e) => update("customerPhone", e.target.value)} placeholder="05 55 00 00 00" autoComplete="tel" inputMode="tel" required />
                <p className="mt-1 text-[11px] text-muted">Le livreur t&apos;appellera sur ce numéro.</p>
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="checkout-email">E-mail (optionnel)</label>
                <input id="checkout-email" type="email" className={inputClass} value={form.customerEmail} onChange={(e) => update("customerEmail", e.target.value)} placeholder="Pour recevoir un suivi par écrit" autoComplete="email" />
              </div>
            </div>
          </section>

          <section className="space-y-4 border-t border-line pt-6">
            <div className="flex items-center gap-2">
              <MapPin size={17} className="text-mustard" />
              <h2 className="display text-lg text-chalk">Adresse de livraison</h2>
            </div>
            <div>
              <label className={labelClass} htmlFor="checkout-wilaya">Wilaya *</label>
              <select id="checkout-wilaya" className={inputClass} value={form.wilaya} onChange={(e) => update("wilaya", e.target.value)} required>
                <option value="">Choisir une wilaya</option>
                {WILAYAS.map((wilaya) => <option key={wilaya} value={wilaya}>{wilaya}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="checkout-address">Adresse complète *</label>
              <textarea id="checkout-address" rows={3} className={cn(inputClass, "resize-y")} value={form.shippingAddress} onChange={(e) => update("shippingAddress", e.target.value)} placeholder="Rue, quartier, commune…" autoComplete="street-address" required />
              <p className="mt-1 text-[11px] text-muted">Indique le maximum de repères utiles pour le livreur (commune, quartier, immeuble).</p>
            </div>
            <div>
              <label className={labelClass} htmlFor="checkout-note">Note pour la commande (optionnel)</label>
              <textarea id="checkout-note" rows={2} className={cn(inputClass, "resize-y")} value={form.customerNote} onChange={(e) => update("customerNote", e.target.value)} placeholder="Ex. livrer après 16h" />
            </div>
          </section>

          <section className="space-y-3 border-t border-line pt-6">
            <div className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-mustard" />
              <h2 className="display text-lg text-chalk">Paiement</h2>
            </div>
            <div className="flex items-start gap-3 rounded border border-mustard/60 bg-mustard/10 p-4">
              <Truck size={18} className="mt-0.5 shrink-0 text-mustard" />
              <div>
                <p className="text-sm font-bold text-chalk">Paiement à la livraison uniquement</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">Tu règles le montant en espèces directement au livreur lors de la réception. Aucun paiement en ligne n&apos;est demandé.</p>
              </div>
            </div>
            {!codEnabled && <p className="text-xs font-bold text-danger">Le paiement à la livraison est momentanément désactivé par la boutique.</p>}
          </section>

          {error && <p className="rounded border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger">{error}</p>}

          <button type="submit" disabled={submitting || !codEnabled} className="btn-primary w-full justify-center py-3.5 text-sm disabled:opacity-50">
            <Phone size={16} /> {submitting ? "ENREGISTREMENT…" : `COMMANDER — ${formatMoney(total, currency)}`}
          </button>
          <p className="text-center text-[11px] text-muted">En validant, tu confirmes que tes coordonnées sont exactes pour la livraison.</p>
        </form>

        <aside className="surface-card sticky top-24 p-5">
          <p className="eyebrow text-lg">Récapitulatif</p>
          <h2 className="display text-xl text-chalk">{itemCount} PIÈCE{itemCount > 1 ? "S" : ""}</h2>
          <div className="mt-4 max-h-[320px] space-y-4 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.key} className="flex gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
                <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded border border-line bg-ink">
                  <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-xs font-bold text-chalk">{item.name}</p>
                  <p className="mt-0.5 text-[11px] text-muted">
                    {item.variantName ? `Taille ${item.variantName} · ` : ""}Qté {item.quantity}
                  </p>
                  <p className="mt-1 text-xs font-bold text-mustard">{formatMoney(item.unitPrice * item.quantity, currency)}</p>
                </div>
              </div>
            ))}
          </div>
          <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Sous-total</dt>
              <dd className="text-chalk">{formatMoney(subtotal, currency)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Livraison</dt>
              <dd className={shipping === 0 ? "font-bold text-success" : "text-chalk"}>{shipping === 0 ? "Offerte" : formatMoney(shipping, currency)}</dd>
            </div>
            {freeShippingThreshold > 0 && subtotal < freeShippingThreshold && (
              <p className="text-[11px] text-muted">Livraison offerte dès {formatMoney(freeShippingThreshold, currency)} d&apos;achat.</p>
            )}
            <div className="flex justify-between gap-4 border-t border-line pt-3">
              <dt className="font-bold text-chalk">Total à payer</dt>
              <dd className="text-xl font-bold text-mustard">{formatMoney(total, currency)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
