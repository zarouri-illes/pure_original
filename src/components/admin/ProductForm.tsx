"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Check, Save, Star, Trash2 } from "lucide-react";
import { BRANDS, CONDITION_LABELS, SIZES } from "@/lib/constants";
import { cn, formatMoney, slugify, totalStock } from "@/lib/utils";
import { createProduct, updateProduct } from "@/actions/products";
import { UploadImageButton } from "@/components/admin/UploadImageButton";
import type { Product } from "@/lib/mock-data";

export type CategoryOption = { name: string; slug: string };

const STATUS_OPTIONS = [
  { value: "PUBLISHED", label: "Publié — visible sur la boutique" },
  { value: "DRAFT", label: "Brouillon — non visible" },
  { value: "HIDDEN", label: "Masqué — retiré du catalogue" },
  { value: "ARCHIVED", label: "Archivé" },
];

type FormState = {
  name: string;
  slug: string;
  description: string;
  category: string;
  price: string;
  compareAtPrice: string;
  sku: string;
  stockQuantity: string;
  lowStockThreshold: string;
  sizeMode: "NONE" | "SINGLE" | "MULTIPLE";
  singleSize: string;
  sizes: string;
  condition: string;
  brand: string;
  color: string;
  material: string;
  measurements: string;
  era: string;
  careNotes: string;
  status: string;
  featured: boolean;
  tags: string;
};

function parseSizes(value: string) {
  return Array.from(new Set(value.split(",").map((size) => size.trim()).filter(Boolean)));
}

function initialState(product?: Product): FormState {
  if (!product) {
    return {
      name: "", slug: "", description: "", category: "", price: "", compareAtPrice: "", sku: "",
      stockQuantity: "", lowStockThreshold: "3", sizeMode: "NONE", singleSize: "", sizes: "",
      condition: "GOOD", brand: "", color: "", material: "", measurements: "", era: "", careNotes: "",
      status: "PUBLISHED", featured: false, tags: "",
    };
  }
  return {
    name: product.name,
    slug: product.slug,
    description: product.description,
    category: product.category?.slug ?? "",
    price: String(product.price),
    compareAtPrice: product.compareAtPrice === null ? "" : String(product.compareAtPrice),
    sku: product.sku ?? "",
    stockQuantity: String(product.stockQuantity),
    lowStockThreshold: String(product.lowStockThreshold),
    sizeMode: product.sizeMode,
    singleSize: product.singleSize ?? "",
    sizes: product.variants.map((variant) => variant.name).join(", "),
    condition: product.condition,
    brand: product.brand ?? "",
    color: product.color ?? "",
    material: product.material ?? "",
    measurements: product.measurements ?? "",
    era: product.era ?? "",
    careNotes: product.careNotes ?? "",
    status: product.status,
    featured: product.featured,
    tags: product.tags,
  };
}

const inputClass = "w-full rounded border border-line bg-charcoal px-3 py-2.5 text-sm text-chalk focus:border-mustard focus:outline-none disabled:cursor-not-allowed disabled:opacity-60";
const labelClass = "mb-2 block text-xs font-bold uppercase tracking-wider text-muted";

export function ProductForm({ product, categories }: { product?: Product; categories: CategoryOption[] }) {
  const router = useRouter();
  const isEdit = Boolean(product);
  const [form, setForm] = useState<FormState>(() => initialState(product));
  const [images, setImages] = useState<string[]>(() => (product?.images.length ? product.images.map((image) => image.imageUrl) : [""]));
  const [variantStocks, setVariantStocks] = useState<Record<string, string>>(() =>
    product ? Object.fromEntries(product.variants.map((variant) => [variant.name, String(variant.stockQuantity)])) : {},
  );
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const categoryOptions = categories.length ? categories : [{ name: "Vestes", slug: "jackets" }];
  const sizeList = form.sizeMode === "MULTIPLE" ? parseSizes(form.sizes) : [];
  const computedStock = form.sizeMode === "MULTIPLE"
    ? sizeList.reduce((sum, size) => sum + (Number(variantStocks[size]) || 0), 0)
    : Number(form.stockQuantity) || 0;
  const threshold = Number(form.lowStockThreshold) || 3;

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function setImage(index: number, value: string) {
    setImages((prev) => prev.map((url, i) => (i === index ? value : url)));
  }
  function addImage() {
    setImages((prev) => [...prev, ""]);
  }
  function addUploadedImage(url: string) {
    setImages((prev) => (prev.length === 1 && prev[0] === "" ? [url] : [...prev, url]));
  }
  function removeImage(index: number) {
    setImages((prev) => (prev.length === 1 ? [""] : prev.filter((_, i) => i !== index)));
  }
  function makePrimary(index: number) {
    setImages((prev) => [prev[index], ...prev.filter((_, i) => i !== index)]);
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus(null);
    setFieldErrors({});

    if (form.sizeMode === "MULTIPLE" && sizeList.length === 0) {
      setStatus({ ok: false, message: "Ajoutez au moins une taille pour un produit à tailles multiples." });
      return;
    }
    if (images.every((url) => !url.trim())) {
      setStatus({ ok: false, message: "Ajoutez au moins une image au produit." });
      return;
    }

    const variants = sizeList.map((name) => ({ name, stockQuantity: Number(variantStocks[name]) || 0 }));
    const payload = {
      ...form,
      stockQuantity: form.sizeMode === "MULTIPLE" ? computedStock : Number(form.stockQuantity) || 0,
      lowStockThreshold: Number(form.lowStockThreshold) || 0,
      slug: form.slug.trim() || slugify(form.name),
      images: images.map((url) => url.trim()).filter(Boolean),
      variants: form.sizeMode === "MULTIPLE" ? variants : undefined,
    };

    setSaving(true);
    try {
      const result = product ? await updateProduct(product.id, payload) : await createProduct(payload);
      if (!result.ok) {
        setFieldErrors(result.fieldErrors ?? {});
        setStatus({ ok: false, message: result.message ?? "Impossible d'enregistrer le produit." });
        return;
      }
      if (product) {
        setStatus({ ok: true, message: result.message ?? "Produit mis à jour." });
        router.refresh();
      } else {
        router.push(result.id ? `/admin/products/${result.id}` : "/admin/products");
        router.refresh();
      }
    } catch {
      setStatus({ ok: false, message: "Impossible d'enregistrer le produit pour le moment." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Link href="/admin/products" className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted hover:text-mustard">
          <ArrowLeft size={15} /> Retour aux produits
        </Link>
        <p className="eyebrow text-sm uppercase tracking-[0.14em] text-muted">Catalogue</p>
        <h1 className="display inline-block text-3xl underline-mark sm:text-4xl">
          {isEdit ? product?.name : "Nouveau produit"}
        </h1>
        <p className="mt-2 text-sm text-muted">
          {isEdit ? "Modifiez la fiche, le stock, les tailles et les images. Les changements sont visibles sur la boutique dès l'enregistrement." : "Créez une nouvelle pièce. Elle apparaîtra sur la boutique une fois publiée."}
        </p>
      </div>

      <section className="surface-card space-y-4 p-6">
        <div>
          <h2 className="display text-lg text-chalk">Informations générales</h2>
          <p className="text-xs text-muted">Nom, classement et description affichés sur la fiche produit.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <label className={labelClass}>Nom du produit</label>
            <input
              className={cn(inputClass, fieldErrors.name && "border-danger")}
              value={form.name}
              onChange={(e) => {
                const name = e.target.value;
                setForm((prev) => ({ ...prev, name, slug: slugTouched ? prev.slug : slugify(name) }));
                setFieldErrors((prev) => {
                  if (!("name" in prev)) return prev;
                  const next = { ...prev };
                  delete next.name;
                  return next;
                });
              }}
              placeholder="Ex. Doudoune Nuptse 700 North Face"
            />
            <ErrorText message={fieldErrors.name} />
          </div>
          <div>
            <label className={labelClass}>Slug (URL)</label>
            <input
              className={cn(inputClass, fieldErrors.slug && "border-danger")}
              value={form.slug}
              onChange={(e) => {
                setSlugTouched(true);
                update("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"));
              }}
              placeholder={slugify(form.name) || "slug-du-produit"}
            />
            <ErrorText message={fieldErrors.slug} />
            <p className="mt-1 truncate text-[11px] text-muted">/product/{form.slug || slugify(form.name) || "..."}</p>
          </div>
          <div>
            <label className={labelClass}>Catégorie</label>
            <select className={inputClass} value={form.category} onChange={(e) => update("category", e.target.value)}>
              <option value="">Sans catégorie</option>
              {categoryOptions.map((category) => (
                <option key={category.slug} value={category.slug}>{category.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>État</label>
            <select className={inputClass} value={form.condition} onChange={(e) => update("condition", e.target.value)}>
              {Object.entries(CONDITION_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
            <ErrorText message={fieldErrors.condition} />
          </div>
          <div>
            <label className={labelClass}>Statut</label>
            <select className={inputClass} value={form.status} onChange={(e) => update("status", e.target.value)}>
              {STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
            <ErrorText message={fieldErrors.status} />
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <label className={labelClass}>Description</label>
            <textarea
              rows={5}
              className={cn(inputClass, "resize-y", fieldErrors.description && "border-danger")}
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
            />
            <ErrorText message={fieldErrors.description} />
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <label className={labelClass}>Tags (séparés par des virgules)</label>
            <input className={inputClass} value={form.tags} onChange={(e) => update("tags", e.target.value)} placeholder="doudoune, duvet, hiver" />
          </div>
        </div>
        <button
          type="button"
          onClick={() => update("featured", !form.featured)}
          className={cn(
            "flex w-full items-start gap-3 rounded border p-4 text-left transition-colors sm:w-auto",
            form.featured ? "border-mustard bg-mustard/10" : "border-line bg-ink/30 hover:border-mustard/60",
          )}
        >
          <span className={cn("mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border", form.featured ? "border-mustard bg-mustard text-ink" : "border-line")}>
            {form.featured && <Check size={13} />}
          </span>
          <span>
            <span className="block text-sm font-bold text-chalk">Mettre en avant sur la page d&apos;accueil</span>
            <span className="block text-xs text-muted">Le produit apparaît dans la section « sélection » de l&apos;accueil s&apos;il est publié.</span>
          </span>
        </button>
      </section>

      <section className="surface-card space-y-4 p-6">
        <div>
          <h2 className="display text-lg text-chalk">Prix & stock</h2>
          <p className="text-xs text-muted">Les prix sont en dinars. Le stock bas déclenche une alerte dans le tableau de bord.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className={labelClass}>Prix (DA)</label>
            <input type="number" min="0" className={cn(inputClass, fieldErrors.price && "border-danger")} value={form.price} onChange={(e) => update("price", e.target.value)} />
            <ErrorText message={fieldErrors.price} />
          </div>
          <div>
            <label className={labelClass}>Prix barré (DA)</label>
            <input type="number" min="0" className={inputClass} value={form.compareAtPrice} onChange={(e) => update("compareAtPrice", e.target.value)} placeholder="Optionnel" />
            {form.price && form.compareAtPrice && Number(form.compareAtPrice) > Number(form.price) && (
              <p className="mt-1 text-[11px] text-mustard">Remise affichée : -{Math.round((1 - Number(form.price) / Number(form.compareAtPrice)) * 100)}%</p>
            )}
          </div>
          <div>
            <label className={labelClass}>SKU / Référence</label>
            <input className={inputClass} value={form.sku} onChange={(e) => update("sku", e.target.value)} placeholder="PO-JKT-010" />
          </div>
          <div>
            <label className={labelClass}>Seuil de stock bas</label>
            <input type="number" min="0" className={inputClass} value={form.lowStockThreshold} onChange={(e) => update("lowStockThreshold", e.target.value)} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className={labelClass}>Mode de taille</label>
            <select className={inputClass} value={form.sizeMode} onChange={(e) => update("sizeMode", e.target.value as FormState["sizeMode"])}>
              <option value="NONE">Aucune taille</option>
              <option value="SINGLE">Taille unique</option>
              <option value="MULTIPLE">Plusieurs tailles</option>
            </select>
          </div>
          {form.sizeMode === "SINGLE" && (
            <div>
              <label className={labelClass}>Taille</label>
              <select className={inputClass} value={form.singleSize} onChange={(e) => update("singleSize", e.target.value)}>
                <option value="">Choisir une taille</option>
                {SIZES.map((size) => <option key={size} value={size}>{size}</option>)}
              </select>
            </div>
          )}
          {form.sizeMode !== "MULTIPLE" && (
            <div>
              <label className={labelClass}>Quantité en stock</label>
              <input type="number" min="0" className={inputClass} value={form.stockQuantity} onChange={(e) => update("stockQuantity", e.target.value)} />
            </div>
          )}
          {form.sizeMode === "MULTIPLE" && (
            <div className="sm:col-span-2">
              <label className={labelClass}>Tailles proposées</label>
              <input
                className={inputClass}
                value={form.sizes}
                onChange={(e) => {
                  const value = e.target.value;
                  update("sizes", value);
                  setVariantStocks((prev) => {
                    const next = { ...prev };
                    for (const size of parseSizes(value)) if (next[size] === undefined) next[size] = "0";
                    return next;
                  });
                }}
                placeholder="S, M, L, XL"
              />
              <p className="mt-1 text-[11px] text-muted">Séparez les tailles par des virgules. Le stock se saisit taille par taille ci-dessous.</p>
            </div>
          )}
        </div>
        {form.sizeMode === "MULTIPLE" && sizeList.length > 0 && (
          <div className="rounded border border-line bg-ink/40 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-muted">Stock par taille</p>
              <span className={cn("text-xs font-bold", computedStock === 0 ? "text-danger" : computedStock <= threshold ? "text-mustard" : "text-success")}>
                Total : {computedStock} en stock {computedStock === 0 ? "(rupture)" : computedStock <= threshold ? "(stock bas)" : ""}
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sizeList.map((size) => (
                <label key={size} className="flex items-center justify-between gap-3 rounded border border-line bg-charcoal px-3 py-2">
                  <span className="text-sm font-bold text-chalk">{size}</span>
                  <input
                    type="number"
                    min="0"
                    aria-label={`Stock taille ${size}`}
                    className="w-20 rounded border border-line bg-ink px-2 py-1.5 text-right text-sm text-chalk focus:border-mustard focus:outline-none"
                    value={variantStocks[size] ?? "0"}
                    onChange={(e) => setVariantStocks((prev) => ({ ...prev, [size]: e.target.value }))}
                  />
                </label>
              ))}
            </div>
            {product && product.variants.length > 0 && (
              <p className="mt-3 text-[11px] text-muted">
                Stock actuel enregistré : {product.variants.map((variant) => `${variant.name} (${variant.stockQuantity})`).join(" · ")} — total {totalStock(product)}.
              </p>
            )}
          </div>
        )}
        {form.sizeMode !== "MULTIPLE" && (
          <p className={cn("text-xs font-bold", computedStock === 0 ? "text-danger" : computedStock <= threshold ? "text-mustard" : "text-success")}>
            Stock {computedStock === 0 ? "en rupture" : computedStock <= threshold ? "bas" : "disponible"} : {computedStock} pièce(s)
          </p>
        )}
      </section>

      <section className="surface-card space-y-4 p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="display text-lg text-chalk">Images du produit</h2>
            <p className="text-xs text-muted">La première image est l&apos;image principale. Téléversez un fichier ou collez une URL.</p>
          </div>
          <div className="flex items-center gap-4">
            <UploadImageButton onUploaded={addUploadedImage} />
            <button type="button" onClick={addImage} className="text-xs font-bold text-mustard hover:underline">+ Ajouter une URL</button>
          </div>
        </div>
        <div className="space-y-3">
          {images.map((url, index) => (
            <div key={index} className="flex flex-wrap items-center gap-3 rounded border border-line bg-ink/30 p-3 sm:flex-nowrap">
              <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded border border-line bg-charcoal">
                {url ? (
                  <Image src={url} alt={`Aperçu image ${index + 1}`} fill className="object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[10px] text-muted">Aucune image</div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                {index === 0 && <span className="mb-1.5 inline-block rounded bg-mustard px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-ink">Image principale</span>}
                <input
                  className={inputClass}
                  value={url}
                  onChange={(e) => setImage(index, e.target.value)}
                  placeholder="https://… ou /images/products/…"
                />
              </div>
              <div className="flex shrink-0 items-center gap-1">
                {index > 0 && (
                  <button type="button" onClick={() => makePrimary(index)} className="rounded p-2 text-muted hover:bg-mustard/10 hover:text-mustard" title="Définir comme image principale">
                    <Star size={16} />
                  </button>
                )}
                <button type="button" onClick={() => removeImage(index)} className="rounded p-2 text-danger hover:bg-danger/10" title="Retirer l'image">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
        <ErrorText message={fieldErrors.images} />
      </section>

      <section className="surface-card space-y-4 p-6">
        <div>
          <h2 className="display text-lg text-chalk">Détails de la pièce</h2>
          <p className="text-xs text-muted">Ces informations apparaissent dans la fiche produit côté client.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className={labelClass}>Marque</label>
            <select className={inputClass} value={form.brand} onChange={(e) => update("brand", e.target.value)}>
              <option value="">Choisir une marque</option>
              {BRANDS.map((brand) => <option key={brand} value={brand}>{brand}</option>)}
              {form.brand && !BRANDS.includes(form.brand as (typeof BRANDS)[number]) && <option value={form.brand}>{form.brand}</option>}
            </select>
          </div>
          <div>
            <label className={labelClass}>Couleur</label>
            <input className={inputClass} value={form.color} onChange={(e) => update("color", e.target.value)} placeholder="Noir" />
          </div>
          <div>
            <label className={labelClass}>Matière</label>
            <input className={inputClass} value={form.material} onChange={(e) => update("material", e.target.value)} placeholder="Nylon / duvet 700" />
          </div>
          <div>
            <label className={labelClass}>Époque</label>
            <input className={inputClass} value={form.era} onChange={(e) => update("era", e.target.value)} placeholder="Années 2020" />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Mesures</label>
            <input className={inputClass} value={form.measurements} onChange={(e) => update("measurements", e.target.value)} placeholder="Aisselle à aisselle 58cm / Longueur 70cm" />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Notes d&apos;entretien</label>
            <input className={inputClass} value={form.careNotes} onChange={(e) => update("careNotes", e.target.value)} placeholder="Laver à froid, sécher sur fil." />
          </div>
        </div>
      </section>

      {status && (
        <p className={cn("rounded border px-4 py-3 text-sm", status.ok ? "border-green/40 bg-green/10 text-green" : "border-danger/40 bg-danger/10 text-danger")}>
          {status.message}
        </p>
      )}

      <div className="sticky bottom-4 z-20 flex flex-col gap-3 rounded border border-line bg-charcoal/95 p-4 shadow-2xl backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs text-muted">
          {product && product.status === "PUBLISHED" ? (
            <Link href={`/product/${product.slug}`} target="_blank" className="font-bold text-mustard hover:underline">Voir la fiche sur la boutique ↗</Link>
          ) : (
            "Les produits en brouillon ou masqués ne sont pas visibles sur la boutique."
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/admin/products" className="btn-outline px-4 py-2.5 text-xs">Annuler</Link>
          <button type="submit" disabled={saving} className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm disabled:opacity-50">
            <Save size={17} /> {saving ? "Enregistrement…" : product ? "Enregistrer les modifications" : "Créer le produit"}
          </button>
        </div>
      </div>

      {isEdit && product && (
        <p className="text-right text-[11px] text-muted">
          Dernière mise à jour : {new Date(product.updatedAt).toLocaleString("fr-FR")} · Prix affiché actuel : {formatMoney(product.price, "DZD")}
        </p>
      )}
    </form>
  );
}

function ErrorText({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs text-danger">{message}</p>;
}
