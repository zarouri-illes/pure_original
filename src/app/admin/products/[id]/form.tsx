"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, Save, MoreHorizontal } from "lucide-react";
import { cn, slugify } from "@/lib/utils";
import { SIZES } from "@/lib/constants";
import type { Product } from "@/lib/mock-data";

const categories = ["t-shirts", "jeans", "jackets", "hoodies", "shirts", "accessories"];
const conditions = ["LIKE_NEW", "GOOD", "VINTAGE"];
const statuses = ["PUBLISHED", "DRAFT", "HIDDEN"];

function initialForm(product: Product) {
  return {
    id: product.id, name: product.name, slug: product.slug, description: product.description,
    category: product.category?.slug ?? "", price: String(product.price),
    compareAtPrice: String(product.compareAtPrice ?? ""), sku: product.sku ?? "",
    stockQuantity: String(product.stockQuantity), lowStockThreshold: String(product.lowStockThreshold),
    sizeMode: product.sizeMode, singleSize: product.singleSize ?? "",
    sizes: product.variants.map((v) => v.name).join(", "),
    condition: product.condition, brand: product.brand ?? "", color: product.color ?? "",
    material: product.material ?? "", measurements: product.measurements ?? "",
    era: product.era ?? "", careNotes: product.careNotes ?? "",
    status: product.status, featured: product.featured, tags: product.tags, images: product.images.map((i) => i.imageUrl),
  };
}

type ProductEditFormProps = { product: Product };

export function ProductEditForm({ product }: ProductEditFormProps) {
  const [form, setForm] = useState(initialForm(product));
  const [images, setImages] = useState(product.images.map((i) => i.imageUrl));

  const handleChange = (key: string, value: string) => setForm((p) => ({ ...p, [key]: value }));
  const handleImageChange = (index: string, value: string) => {
    const next = [...images];
    next[Number(index)] = value;
    setImages(next);
  };
  const addImage = () => setImages((prev) => [...prev, ""]);
  const removeImage = (index: number) => setImages((prev) => prev.filter((_, i) => i !== index));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Produit mis à jour (démo uniquement — aucun backend connecté pour l'instant).");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Nom du produit</label>
          <input
            name="name"
            className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
          <label className="block mt-2 text-xs font-bold uppercase tracking-wider text-muted mb-2">Slug</label>
          <input
            name="slug"
            className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
            value={form.slug}
            onChange={(e) => handleChange("slug", e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Catégorie</label>
          <select
            name="category"
            className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
            value={form.category}
            onChange={(e) => handleChange("category", e.target.value)}
          >
            <option value="">Choisir une catégorie</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {({ "t-shirts": "T-shirts", jeans: "Jeans", jackets: "Vestes", hoodies: "Sweats à capuche", shirts: "Chemises", accessories: "Accessoires" } as Record<string, string>)[c] ?? c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">État</label>
          <select
            name="condition"
            className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
            value={form.condition}
            onChange={(e) => handleChange("condition", e.target.value)}
          >
            {conditions.map((c) => (
              <option key={c} value={c}>{({ LIKE_NEW: "Comme neuf", GOOD: "Bon état", VINTAGE: "Vintage" } as Record<string, string>)[c] ?? c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Statut</label>
          <select
            name="status"
            className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
            value={form.status}
            onChange={(e) => handleChange("status", e.target.value)}
          >
            {statuses.map((s) => (
              <option key={s} value={s}>{({ PUBLISHED: "Publié", DRAFT: "Brouillon", HIDDEN: "Masqué" } as Record<string, string>)[s] ?? s}</option>
            ))}
          </select>
        </div>
        <div className="lg:col-span-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Description</label>
          <textarea
            name="description"
            rows={4}
            className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Prix (DA)</label>
          <input
            name="price"
            type="number"
            className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
            value={form.price}
            onChange={(e) => handleChange("price", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Prix barré (DA)</label>
          <input
            name="compareAtPrice"
            type="number"
            className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
            value={form.compareAtPrice}
            onChange={(e) => handleChange("compareAtPrice", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">SKU</label>
          <input
            name="sku"
            className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
            value={form.sku}
            onChange={(e) => handleChange("sku", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Quantité en stock</label>
          <input
            name="stockQuantity"
            type="number"
            className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
            value={form.stockQuantity}
            onChange={(e) => handleChange("stockQuantity", e.target.value)}
          />
        </div>
      </div>


      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Taille</label>
          <select
            name="sizeMode"
            className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
            value={form.sizeMode}
            onChange={(e) => handleChange("sizeMode", e.target.value)}
          >
            <option value="NONE">Aucune taille</option>
            <option value="SINGLE">Taille unique</option>
            <option value="MULTIPLE">Plusieurs tailles</option>
          </select>
        </div>
        {form.sizeMode === "SINGLE" && (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Taille unique</label>
            <select
              name="singleSize"
              className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
              value={form.singleSize}
              onChange={(e) => handleChange("singleSize", e.target.value)}
            >
              <option value="">Choisir une taille</option>
              {SIZES.map((size) => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>
        )}
        {form.sizeMode === "MULTIPLE" && (
          <div className="lg:col-span-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Tailles disponibles (séparées par des virgules)</label>
            <input
              name="sizes"
              placeholder="S, M, L, XL"
              className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
              value={form.sizes}
              onChange={(e) => handleChange("sizes", e.target.value)}
            />
          </div>
        )}
      </div>

      <div className="border border-line rounded p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted">Images du produit</h3>
          <button type="button" onClick={addImage} className="text-xs font-bold text-mustard hover:underline">+ Ajouter une image</button>
        </div>
        <div className="space-y-3">
          {images.map((url, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="relative shrink-0 h-20 w-24 rounded overflow-hidden border border-line bg-muted/20">
                {url ? (
                  <Image src={url} alt="aperçu" fill className="object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[10px] text-muted">Aucune image</div>
                )}
              </div>
              <input
                className="flex-1 px-3 py-2 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
                value={url}
                onChange={(e) => handleImageChange(String(index), e.target.value)}
              />
              <button type="button" onClick={() => removeImage(index)} className="p-1 text-danger hover:bg-danger/10 rounded" disabled={images.length === 1} title="Retirer">
                <MoreHorizontal size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Marque</label>
          <input
            name="brand"
            className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
            value={form.brand}
            onChange={(e) => handleChange("brand", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Couleur</label>
          <input
            name="color"
            className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
            value={form.color}
            onChange={(e) => handleChange("color", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Matière</label>
          <input
            name="material"
            className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
            value={form.material}
            onChange={(e) => handleChange("material", e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">Tags (séparés par des virgules)</label>
          <input
            name="tags"
            className="w-full px-3 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
            value={form.tags}
            onChange={(e) => handleChange("tags", e.target.value)}
          />
        </div>
      </div>

      <div className="flex items-center gap-4 pt-6 border-t border-line">
        <Link href={`/admin/products/${form.id}`} className="btn-outline px-5 py-2.5">Annuler</Link>
        <button type="submit" className="btn-primary inline-flex items-center gap-2 px-5 py-2.5">
          <Save size={18} /> Enregistrer les modifications
        </button>
      </div>

      <div className="text-xs text-muted uppercase tracking-wider">
        Démo frontend uniquement — aucun backend connecté pour l&apos;instant.
      </div>
    </form>
  );
}
