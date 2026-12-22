"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Eye } from "lucide-react";
import type { HomeSettings } from "@/lib/settings";
import { saveHomeSettings } from "@/actions/settings";
import { Field, TextArea, Toggle, SaveBar } from "@/components/admin/SettingsFields";

type HomeFormProps = {
  initial: HomeSettings;
  publishedFeatured: number;
  totalPublished: number;
};

export function HomeSettingsForm({ initial, publishedFeatured, totalPublished }: HomeFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<HomeSettings>(initial);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

  const setHero = (key: keyof HomeSettings["hero"], value: string) =>
    setForm((prev) => ({ ...prev, hero: { ...prev.hero, [key]: value } }));
  const setHeroCta = (cta: "primaryCta" | "secondaryCta", key: "label" | "href", value: string) =>
    setForm((prev) => ({ ...prev, hero: { ...prev.hero, [cta]: { ...prev.hero[cta], [key]: value } } }));
  const setPromo = (key: keyof HomeSettings["promo"], value: string | boolean) =>
    setForm((prev) => ({ ...prev, promo: { ...prev.promo, [key]: value } }));
  const setStoryCta = (key: "label" | "href", value: string) =>
    setForm((prev) => ({ ...prev, storyCta: { ...prev.storyCta, [key]: value } }));

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setStatus(null);
    const result = await saveHomeSettings(form);
    setStatus(result);
    setSaving(false);
    if (result.ok) router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-sm uppercase tracking-[0.14em] text-muted">Boutique · Page d&apos;accueil</p>
          <h1 className="display inline-block text-3xl underline-mark sm:text-4xl">Contenu de la page d&apos;accueil</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Chaque champ ci-dessous est affiché sur la page d&apos;accueil publique. {totalPublished} produits publiés, dont {publishedFeatured} mis en avant dans « {form.featuredTitle} ».
          </p>
        </div>
        <Link href="/" target="_blank" className="btn-outline inline-flex shrink-0 items-center gap-2 text-xs">
          <Eye size={15} /> Voir la page <ArrowUpRight size={14} />
        </Link>
      </div>

      <section className="surface-card space-y-4 p-6">
        <div>
          <h2 className="display text-lg text-chalk">Hero</h2>
          <p className="text-xs text-muted">Le premier bloc visible en haut de la page d&apos;accueil.</p>
        </div>
        <Field label="Accroche (eyebrow)" value={form.hero.eyebrow} onChange={(v) => setHero("eyebrow", v)} />
        <Field label="Titre principal" value={form.hero.title} onChange={(v) => setHero("title", v)} />
        <TextArea label="Sous-titre" value={form.hero.subtitle} onChange={(v) => setHero("subtitle", v)} />
        <Field label="Note sous les boutons" value={form.hero.note} onChange={(v) => setHero("note", v)} placeholder="Séparée par des ·" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Bouton principal — texte" value={form.hero.primaryCta.label} onChange={(v) => setHeroCta("primaryCta", "label", v)} />
          <Field label="Bouton principal — lien" value={form.hero.primaryCta.href} onChange={(v) => setHeroCta("primaryCta", "href", v)} />
          <Field label="Bouton secondaire — texte" value={form.hero.secondaryCta.label} onChange={(v) => setHeroCta("secondaryCta", "label", v)} />
          <Field label="Bouton secondaire — lien" value={form.hero.secondaryCta.href} onChange={(v) => setHeroCta("secondaryCta", "href", v)} />
        </div>
        <TextArea
          label="Bandeau défilant (une phrase par ligne)"
          value={form.marquee.join("\n")}
          onChange={(v) => setForm((prev) => ({ ...prev, marquee: v.split("\n").map((line) => line.trim()).filter(Boolean) }))}
          rows={4}
        />
      </section>

      <section className="surface-card space-y-4 p-6">
        <div>
          <h2 className="display text-lg text-chalk">Sections produits</h2>
          <p className="text-xs text-muted">Titres des sections qui affichent les produits publiés de la boutique.</p>
        </div>
        <Field label="Titre de la section catégories" value={form.categoriesTitle} onChange={(v) => setForm((prev) => ({ ...prev, categoriesTitle: v }))} />
        <Field label="Titre de la section mise en avant" value={form.featuredTitle} onChange={(v) => setForm((prev) => ({ ...prev, featuredTitle: v }))} />
        <TextArea label="Texte de la section mise en avant" value={form.featuredText} onChange={(v) => setForm((prev) => ({ ...prev, featuredText: v }))} />
        <div className="rounded border border-line bg-ink/40 p-4 text-xs text-muted">
          La section « {form.featuredTitle || "mise en avant"} » affiche automatiquement les produits <strong className="text-chalk">publiés</strong> et marqués <strong className="text-chalk">featured</strong> dans le catalogue. Actuellement : {publishedFeatured} produit(s).{" "}
          <Link href="/admin/products" className="font-bold text-mustard hover:underline">Gérer les produits</Link>
        </div>
      </section>

      <section className="surface-card space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="display text-lg text-chalk">Bandeau promotionnel</h2>
            <p className="text-xs text-muted">S&apos;affiche entre les catégories et la sélection mise en avant.</p>
          </div>
          <Toggle label={form.promo.enabled ? "Actif" : "Désactivé"} checked={form.promo.enabled} onChange={(v) => setPromo("enabled", v)} />
        </div>
        <div className={form.promo.enabled ? "space-y-4" : "space-y-4 opacity-50"}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Étiquette" value={form.promo.label} onChange={(v) => setPromo("label", v)} />
            <Field label="Titre" value={form.promo.title} onChange={(v) => setPromo("title", v)} />
          </div>
          <TextArea label="Texte" value={form.promo.text} onChange={(v) => setPromo("text", v)} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Bouton — texte" value={form.promo.ctaLabel} onChange={(v) => setPromo("ctaLabel", v)} />
            <Field label="Bouton — lien" value={form.promo.ctaHref} onChange={(v) => setPromo("ctaHref", v)} />
          </div>
        </div>
      </section>

      <section className="surface-card space-y-4 p-6">
        <div>
          <h2 className="display text-lg text-chalk">Notre histoire</h2>
          <p className="text-xs text-muted">Bloc éditorial avec l&apos;image du rack.</p>
        </div>
        <Field label="Titre" value={form.storyTitle} onChange={(v) => setForm((prev) => ({ ...prev, storyTitle: v }))} />
        <TextArea label="Texte" value={form.storyText} onChange={(v) => setForm((prev) => ({ ...prev, storyText: v }))} />
        <TextArea
          label="Points clés (un par ligne)"
          value={form.storyPoints.join("\n")}
          onChange={(v) => setForm((prev) => ({ ...prev, storyPoints: v.split("\n").map((line) => line.trim()).filter(Boolean) }))}
          rows={4}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Bouton — texte" value={form.storyCta.label} onChange={(v) => setStoryCta("label", v)} />
          <Field label="Bouton — lien" value={form.storyCta.href} onChange={(v) => setStoryCta("href", v)} />
        </div>
      </section>

      <section className="surface-card space-y-4 p-6">
        <div>
          <h2 className="display text-lg text-chalk">Réseaux & newsletter</h2>
          <p className="text-xs text-muted">Les liens des réseaux sociaux se règlent dans <Link href="/admin/settings" className="text-mustard hover:underline">Paramètres</Link>.</p>
        </div>
        <Field label="Accroche réseaux sociaux" value={form.socialTitle} onChange={(v) => setForm((prev) => ({ ...prev, socialTitle: v }))} />
        <TextArea label="Texte réseaux sociaux" value={form.socialText} onChange={(v) => setForm((prev) => ({ ...prev, socialText: v }))} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Titre newsletter" value={form.newsletterTitle} onChange={(v) => setForm((prev) => ({ ...prev, newsletterTitle: v }))} />
          <Field label="Texte newsletter" value={form.newsletterText} onChange={(v) => setForm((prev) => ({ ...prev, newsletterText: v }))} />
        </div>
      </section>

      <SaveBar saving={saving} status={status} label="Publier sur la page d'accueil" />
    </form>
  );
}
