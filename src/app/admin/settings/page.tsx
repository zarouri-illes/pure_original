"use client";

import { useState } from "react";
import { Save } from "lucide-react";
import { defaultStore } from "@/lib/settings";

export default function AdminSettingsPage() {
  const [form, setForm] = useState(defaultStore);

  const update = (section: keyof typeof form, key: string, value: string | number | boolean) =>
    setForm((prev) => ({ ...prev, [section]: { ...(prev[section] as object), [key]: value } }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Paramètres enregistrés (démo uniquement — aucun backend connecté pour l'instant).");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
      <div>
        <p className="eyebrow text-sm uppercase tracking-[0.14em] text-muted">Configuration</p>
        <h1 className="display text-3xl underline-mark inline-block sm:text-4xl">Paramètres</h1>
      </div>

      <section className="surface-card space-y-4 p-6">
        <h2 className="display text-lg text-chalk">Boutique</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nom de la boutique" value={form.name} onChange={(v) => setForm((p) => ({ ...p, name: v }))} />
          <Field label="E-mail" value={form.email} onChange={(v) => setForm((p) => ({ ...p, email: v }))} />
          <Field label="Téléphone" value={form.phone} onChange={(v) => setForm((p) => ({ ...p, phone: v }))} />
          <Field label="Adresse" value={form.address} onChange={(v) => setForm((p) => ({ ...p, address: v }))} />
          <Field label="Devise" value={form.currency} onChange={(v) => setForm((p) => ({ ...p, currency: v }))} />
          <Field label="Horaires d'ouverture" value={form.businessHours} onChange={(v) => setForm((p) => ({ ...p, businessHours: v }))} />
        </div>
      </section>

      <section className="surface-card space-y-4 p-6">
        <h2 className="display text-lg text-chalk">Livraison & paiements</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Frais fixes" value={String(form.shippingFlatRate)} onChange={(v) => setForm((p) => ({ ...p, shippingFlatRate: Number(v) }))} />
          <Field label="Seuil de livraison gratuite" value={String(form.freeShippingThreshold)} onChange={(v) => setForm((p) => ({ ...p, freeShippingThreshold: Number(v) }))} />
        </div>
        <div className="flex flex-wrap gap-6 pt-2">
          <Toggle label="Paiement à la livraison" checked={form.codEnabled} onChange={(v) => setForm((p) => ({ ...p, codEnabled: v }))} />
          <Toggle label="Paiements en ligne" checked={form.onlinePaymentsEnabled} onChange={(v) => setForm((p) => ({ ...p, onlinePaymentsEnabled: v }))} />
        </div>
      </section>

      <section className="surface-card space-y-4 p-6">
        <h2 className="display text-lg text-chalk">Réseaux sociaux</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Instagram" value={form.social.instagram} onChange={(v) => update("social", "instagram", v)} />
          <Field label="Facebook" value={form.social.facebook} onChange={(v) => update("social", "facebook", v)} />
          <Field label="TikTok" value={form.social.tiktok} onChange={(v) => update("social", "tiktok", v)} />
          <Field label="WhatsApp" value={form.social.whatsapp} onChange={(v) => update("social", "whatsapp", v)} />
        </div>
      </section>

      <div className="flex items-center gap-4 pt-2">
        <button type="submit" className="btn-primary inline-flex items-center gap-2 px-5 py-2.5">
          <Save size={18} /> Enregistrer les paramètres
        </button>
      </div>

      <p className="text-xs uppercase tracking-wider text-muted">
        Démo frontend uniquement — aucun backend connecté pour l&apos;instant.
      </p>
    </form>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <div>
      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">{label}</label>
      <input
        className="w-full rounded border border-line bg-charcoal px-3 py-2.5 text-sm text-chalk focus:border-mustard focus:outline-none"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full border transition-colors ${checked ? "border-mustard bg-mustard" : "border-line bg-surface"}`}
      >
        <span className={`absolute top-0.5 h-4 w-4 rounded-full transition-all ${checked ? "left-[22px] bg-ink" : "left-1 bg-muted"}`} />
      </button>
      <span className="text-sm font-bold uppercase tracking-wider text-chalk/80">{label}</span>
    </label>
  );
}
