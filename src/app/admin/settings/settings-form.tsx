"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { StoreSettings } from "@/lib/settings";
import { saveStoreSettings } from "@/actions/settings";
import { Field, TextArea, Toggle, SaveBar } from "@/components/admin/SettingsFields";

export function SettingsForm({ initial }: { initial: StoreSettings }) {
  const router = useRouter();
  const [form, setForm] = useState<StoreSettings>(initial);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

  const update = <S extends "social" | "footer">(section: S, key: keyof StoreSettings[S], value: string) =>
    setForm((prev) => ({ ...prev, [section]: { ...prev[section], [key]: value } }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    const result = await saveStoreSettings(form);
    setStatus(result);
    setSaving(false);
    if (result.ok) router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl space-y-6">
      <div>
        <p className="eyebrow text-sm uppercase tracking-[0.14em] text-muted">Configuration</p>
        <h1 className="display inline-block text-3xl underline-mark sm:text-4xl">Paramètres de la boutique</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Ces réglages alimentent le pied de page, la page contact, les informations de livraison et les options de commande côté client.
        </p>
      </div>

      <section className="surface-card space-y-4 p-6">
        <div>
          <h2 className="display text-lg text-chalk">Identité</h2>
          <p className="text-xs text-muted">Nom, coordonnées et langue de la boutique.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nom de la boutique" value={form.name} onChange={(v) => setForm((p) => ({ ...p, name: v }))} />
          <Field label="E-mail" type="email" value={form.email} onChange={(v) => setForm((p) => ({ ...p, email: v }))} />
          <Field label="Téléphone" value={form.phone} onChange={(v) => setForm((p) => ({ ...p, phone: v }))} />
          <Field label="Adresse" value={form.address} onChange={(v) => setForm((p) => ({ ...p, address: v }))} />
          <Field label="Horaires d'ouverture" value={form.businessHours} onChange={(v) => setForm((p) => ({ ...p, businessHours: v }))} />
          <Field label="Devise" value={form.currency} onChange={(v) => setForm((p) => ({ ...p, currency: v }))} />
          <Field label="Locale (ex. fr-DZ)" value={form.locale} onChange={(v) => setForm((p) => ({ ...p, locale: v }))} />
        </div>
      </section>

      <section className="surface-card space-y-4 p-6">
        <div>
          <h2 className="display text-lg text-chalk">Commandes, livraison & paiements</h2>
          <p className="text-xs text-muted">Les options actives sont reprises dans le tunnel de commande et les pages d&apos;aide.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Frais de livraison fixes" type="number" value={String(form.shippingFlatRate)} onChange={(v) => setForm((p) => ({ ...p, shippingFlatRate: Number(v) || 0 }))} />
          <Field label="Seuil de livraison gratuite" type="number" value={String(form.freeShippingThreshold)} onChange={(v) => setForm((p) => ({ ...p, freeShippingThreshold: Number(v) || 0 }))} />
          <Field label="Seuil de stock bas" type="number" value={String(form.lowStockThreshold)} onChange={(v) => setForm((p) => ({ ...p, lowStockThreshold: Number(v) || 0 }))} />
          <Field label="Préfixe des commandes" value={form.orderNumberPrefix} onChange={(v) => setForm((p) => ({ ...p, orderNumberPrefix: v }))} />
        </div>
        <div className="flex flex-wrap gap-6 pt-2">
          <Toggle label="Commande invité" checked={form.guestCheckout} onChange={(v) => setForm((p) => ({ ...p, guestCheckout: v }))} />
          <Toggle label="Paiement à la livraison" checked={form.codEnabled} onChange={(v) => setForm((p) => ({ ...p, codEnabled: v }))} />
          <Toggle label="Paiements en ligne" checked={form.onlinePaymentsEnabled} onChange={(v) => setForm((p) => ({ ...p, onlinePaymentsEnabled: v }))} />
        </div>
        <TextArea label="Note affichée sur les paiements" value={form.paymentNote} onChange={(v) => setForm((p) => ({ ...p, paymentNote: v }))} />
      </section>

      <section className="surface-card space-y-4 p-6">
        <div>
          <h2 className="display text-lg text-chalk">Réseaux sociaux</h2>
          <p className="text-xs text-muted">Utilisés dans le pied de page, la page contact et la section sociale de l&apos;accueil.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Instagram" value={form.social.instagram} onChange={(v) => update("social", "instagram", v)} />
          <Field label="Facebook" value={form.social.facebook} onChange={(v) => update("social", "facebook", v)} />
          <Field label="TikTok" value={form.social.tiktok} onChange={(v) => update("social", "tiktok", v)} />
          <Field label="WhatsApp" value={form.social.whatsapp} onChange={(v) => update("social", "whatsapp", v)} />
        </div>
      </section>

      <section className="surface-card space-y-4 p-6">
        <div>
          <h2 className="display text-lg text-chalk">Pied de page</h2>
          <p className="text-xs text-muted">Description et titres des colonnes du footer.</p>
        </div>
        <TextArea label="Description" value={form.footer.description} onChange={(v) => update("footer", "description", v)} />
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Titre colonne boutique" value={form.footer.shopTitle} onChange={(v) => update("footer", "shopTitle", v)} />
          <Field label="Titre colonne aide" value={form.footer.helpTitle} onChange={(v) => update("footer", "helpTitle", v)} />
          <Field label="Titre colonne légal" value={form.footer.legalTitle} onChange={(v) => update("footer", "legalTitle", v)} />
        </div>
      </section>

      <SaveBar saving={saving} status={status} label="Enregistrer les paramètres" />
    </form>
  );
}
