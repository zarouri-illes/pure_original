"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { useFormStatus } from "react-dom";
import { Plus, Trash2, Upload, ImageIcon } from "lucide-react";
import { saveProductAction } from "@/app/actions/admin";
import type { ActionState } from "@/app/actions/auth";
import { cn, slugify } from "@/lib/utils";
import { CONDITIONS, SIZE_MODES } from "@/lib/constants";

type ImageItem = { imageUrl: string; altText: string };
type VariantItem = { id?: string; name: string; stockQuantity: number; priceOverride: string; sku: string };

type Initial = {
  id?: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  condition: string;
  brand: string;
  color: string;
  style: string;
  tags: string;
  categoryId: string;
  status: string;
  featured: boolean;
  sizeMode: string;
  stockQuantity: number;
  sku: string;
  seoTitle: string;
  seoDescription: string;
  lowStockThreshold: number;
  images: ImageItem[];
  variants: VariantItem[];
};

function Submit({ edit }: { edit: boolean }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="btn-primary px-10">{pending ? "SAVING…" : edit ? "SAVE PRODUCT" : "CREATE PRODUCT"}</button>;
}

export function ProductForm({
  initial,
  categories,
}: {
  initial: Initial;
  categories: { id: string; name: string }[];
}) {
  const [images, setImages] = useState<ImageItem[]>(initial.images);
  const [variants, setVariants] = useState<VariantItem[]>(initial.variants);
  const [sizeMode, setSizeMode] = useState(initial.sizeMode);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const [state, action] = useActionState<ActionState, FormData>(async (prev, formData) => {
    const data = new FormData();
    formData.forEach((value, key) => data.append(key, value));
    const price = Number(formData.get("price") ?? 0);
    const compare = Number(formData.get("compareAtPrice") ?? 0);
    data.set("price", String(Math.round(price * 100)));
    data.set("compareAtPrice", compare ? String(Math.round(compare * 100)) : "");
    const variantsRaw = variants.map((variant) => ({
      ...variant,
      priceOverride: variant.priceOverride ? String(Math.round(Number(variant.priceOverride) * 100)) : "",
    }));
    data.set("variants", JSON.stringify(variantsRaw));
    data.set("images", JSON.stringify(images));
    data.set("featured", formData.get("featured") ? "true" : "false");
    return saveProductAction(prev, data);
  }, { ok: false });

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true);
    setUploadError("");
    try {
      const formData = new FormData();
      Array.from(files).forEach((file) => formData.append("files", file));
      const response = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Upload failed.");
      setImages((current) => [...current, ...data.urls.map((url: string) => ({ imageUrl: url, altText: initial.name }))]);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <form action={action} className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <input type="hidden" name="id" value={initial.id ?? ""} />
      <input type="hidden" name="images" value={JSON.stringify(images)} />
      <input type="hidden" name="variants" value={JSON.stringify(variants)} />

      <div className="space-y-6">
        {state.errors?.form && <FieldError message={state.errors.form} />}

        <section className="surface-card p-6">
          <h2 className="display text-xl">BASICS</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="field-label" htmlFor="name">Product name *</label>
              <input
                id="name" name="name" defaultValue={initial.name} className={cn("field", state.errors?.name && "border-danger")}
                onChange={(event) => {
                  if (!slugTouched) {
                    const input = document.getElementById("slug") as HTMLInputElement;
                    if (input) input.value = slugify(event.target.value);
                  }
                }}
              />
              <FieldError message={state.errors?.name} />
            </div>
            <div className="sm:col-span-2">
              <label className="field-label" htmlFor="slug">Slug *</label>
              <input id="slug" name="slug" defaultValue={initial.slug} className={cn("field", state.errors?.slug && "border-danger")} onChange={() => setSlugTouched(true)} />
              <FieldError message={state.errors?.slug} />
            </div>
            <div className="sm:col-span-2">
              <label className="field-label" htmlFor="description">Description *</label>
              <textarea id="description" name="description" rows={6} defaultValue={initial.description} className={cn("field resize-none", state.errors?.description && "border-danger")} />
              <FieldError message={state.errors?.description} />
            </div>
            <div>
              <label className="field-label" htmlFor="price">Price (major units) *</label>
              <input id="price" name="price" type="number" step="0.01" min="0" defaultValue={(initial.price / 100).toFixed(2)} className={cn("field", state.errors?.price && "border-danger")} />
              <FieldError message={state.errors?.price} />
            </div>
            <div>
              <label className="field-label" htmlFor="compareAtPrice">Compare-at price</label>
              <input id="compareAtPrice" name="compareAtPrice" type="number" step="0.01" min="0" defaultValue={initial.compareAtPrice ? (initial.compareAtPrice / 100).toFixed(2) : ""} className="field" />
            </div>
            <div>
              <label className="field-label" htmlFor="condition">Condition *</label>
              <select id="condition" name="condition" defaultValue={initial.condition} className="field">
                {CONDITIONS.map((condition) => <option key={condition} value={condition}>{condition}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label" htmlFor="categoryId">Category</label>
              <select id="categoryId" name="categoryId" defaultValue={initial.categoryId} className="field">
                <option value="">— none —</option>
                {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
              </select>
            </div>
            <div><label className="field-label" htmlFor="brand">Brand</label><input id="brand" name="brand" defaultValue={initial.brand} className="field" /></div>
            <div><label className="field-label" htmlFor="color">Colour</label><input id="color" name="color" defaultValue={initial.color} className="field" /></div>
            <div><label className="field-label" htmlFor="style">Style</label><input id="style" name="style" defaultValue={initial.style} className="field" /></div>
            <div><label className="field-label" htmlFor="sku">SKU / reference</label><input id="sku" name="sku" defaultValue={initial.sku} className="field" /></div>
            <div className="sm:col-span-2">
              <label className="field-label" htmlFor="tags">Tags (comma separated)</label>
              <input id="tags" name="tags" defaultValue={initial.tags} className="field" placeholder="vintage, graphic, new" />
            </div>
          </div>
        </section>

        <section className="surface-card p-6">
          <h2 className="display text-xl">VARIATIONS & STOCK</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div>
              <label className="field-label" htmlFor="sizeMode">Size mode</label>
              <select id="sizeMode" name="sizeMode" value={sizeMode} onChange={(event) => setSizeMode(event.target.value)} className="field">
                {SIZE_MODES.map((mode) => <option key={mode} value={mode}>{mode}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label" htmlFor="stockQuantity">Product stock</label>
              <input id="stockQuantity" name="stockQuantity" type="number" min="0" defaultValue={initial.stockQuantity} className="field" />
              <p className="mt-1 text-[10px] text-muted">Used when size mode is NONE or SINGLE.</p>
            </div>
            <div>
              <label className="field-label" htmlFor="lowStockThreshold">Low stock alert at</label>
              <input id="lowStockThreshold" name="lowStockThreshold" type="number" min="0" defaultValue={initial.lowStockThreshold} className="field" />
            </div>
          </div>

          {sizeMode === "MULTIPLE" && (
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <p className="field-label mb-0">Sizes / variants *</p>
                <button type="button" onClick={() => setVariants((current) => [...current, { name: "", stockQuantity: 0, priceOverride: "", sku: "" }])} className="btn-outline btn-sm">
                  <Plus size={13} /> ADD SIZE
                </button>
              </div>
              <div className="mt-3 space-y-2">
                {variants.map((variant, index) => (
                  <div key={variant.id ?? `new-${index}`} className="grid grid-cols-[1fr_100px_110px_1fr_auto] gap-2 border border-line p-2">
                    <input aria-label="Variant name" value={variant.name} placeholder="Size" className="field px-2 py-2 text-xs" onChange={(event) => setVariants((current) => current.map((v, i) => i === index ? { ...v, name: event.target.value } : v))} />
                    <input aria-label="Stock" type="number" min="0" value={variant.stockQuantity} className="field px-2 py-2 text-xs" onChange={(event) => setVariants((current) => current.map((v, i) => i === index ? { ...v, stockQuantity: Number(event.target.value) } : v))} />
                    <input aria-label="Price override" type="number" min="0" step="0.01" value={variant.priceOverride} placeholder="Override" className="field px-2 py-2 text-xs" onChange={(event) => setVariants((current) => current.map((v, i) => i === index ? { ...v, priceOverride: event.target.value } : v))} />
                    <input aria-label="Variant SKU" value={variant.sku} placeholder="SKU" className="field px-2 py-2 text-xs" onChange={(event) => setVariants((current) => current.map((v, i) => i === index ? { ...v, sku: event.target.value } : v))} />
                    <button type="button" aria-label="Remove variant" onClick={() => setVariants((current) => current.filter((_, i) => i !== index))} className="px-2 text-muted hover:text-danger"><Trash2 size={15} /></button>
                  </div>
                ))}
                {variants.length === 0 && <p className="border border-dashed border-line p-4 text-center text-xs text-muted">No sizes yet. Add at least one.</p>}
              </div>
              <FieldError message={state.errors?.variants} />
            </div>
          )}
        </section>

        <section className="surface-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="display text-xl">IMAGES</h2>
            <label className="btn-outline btn-sm cursor-pointer">
              {uploading ? "UPLOADING…" : <><Upload size={13} /> UPLOAD</>}
              <input type="file" accept="image/*" multiple className="hidden" onChange={(event) => upload(event.target.files)} />
            </label>
          </div>
          <p className="mt-2 text-[11px] text-muted">The first image is the primary photo. Drag-free: use the arrows to reorder.</p>
          {uploadError && <p className="mt-3 text-xs text-danger">{uploadError}</p>}
          <FieldError message={state.errors?.images} />

          <div className="mt-4 space-y-2">
            {images.map((image, index) => (
              <div key={image.imageUrl + index} className="flex items-center gap-3 border border-line p-2">
                <div className="relative h-14 w-12 shrink-0 bg-[#e8e6e1]">
                  <Image src={image.imageUrl} alt="" fill sizes="48px" className="object-cover" unoptimized />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="truncate text-[10px] text-muted">{image.imageUrl}</p>
                  <input aria-label="Alt text" value={image.altText} placeholder="Alt text" className="field px-2 py-1.5 text-xs" onChange={(event) => setImages((current) => current.map((item, i) => i === index ? { ...item, altText: event.target.value } : item))} />
                </div>
                <div className="flex flex-col gap-1">
                  <button type="button" aria-label="Move up" disabled={index === 0} onClick={() => setImages((current) => { const next = [...current]; [next[index - 1], next[index]] = [next[index], next[index - 1]]; return next; })} className="text-muted hover:text-mustard disabled:opacity-30">▲</button>
                  <button type="button" aria-label="Move down" disabled={index === images.length - 1} onClick={() => setImages((current) => { const next = [...current]; [next[index + 1], next[index]] = [next[index], next[index + 1]]; return next; })} className="text-muted hover:text-mustard disabled:opacity-30">▼</button>
                </div>
                <button type="button" aria-label="Remove image" onClick={() => setImages((current) => current.filter((_, i) => i !== index))} className="text-muted hover:text-danger"><Trash2 size={15} /></button>
              </div>
            ))}
            {images.length === 0 && <div className="border border-dashed border-line p-8 text-center text-xs text-muted"><ImageIcon size={24} className="mx-auto mb-2" />Upload at least one product photo.</div>}
          </div>
        </section>

        <section className="surface-card p-6">
          <h2 className="display text-xl">SEO</h2>
          <div className="mt-5 grid gap-4">
            <div><label className="field-label" htmlFor="seoTitle">SEO title</label><input id="seoTitle" name="seoTitle" defaultValue={initial.seoTitle} className="field" /></div>
            <div><label className="field-label" htmlFor="seoDescription">SEO description</label><textarea id="seoDescription" name="seoDescription" rows={2} defaultValue={initial.seoDescription} className="field resize-none" /></div>
          </div>
        </section>
      </div>

      <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
        <section className="surface-card p-6">
          <h2 className="display text-xl">PUBLISH</h2>
          <div className="mt-5 space-y-4">
            <div>
              <label className="field-label" htmlFor="status">Status</label>
              <select id="status" name="status" defaultValue={initial.status} className="field">
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
            <label className="flex cursor-pointer items-center gap-3 text-sm text-muted">
              <input type="checkbox" name="featured" defaultChecked={initial.featured} className="h-4 w-4 accent-[#F5B900]" />
              Feature this product
            </label>
          </div>
          <div className="mt-6 border-t border-line pt-5">
            <Submit edit={Boolean(initial.id)} />
            {state.ok && state.message && <p className="mt-3 text-xs text-success">{state.message}</p>}
          </div>
        </section>
      </aside>
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  return message ? <span className="field-error">{message}</span> : null;
}
