"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { useFormStatus } from "react-dom";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { saveCollectionAction, deleteCollectionAction } from "@/app/actions/admin";
import type { ActionState } from "@/app/actions/auth";
import { cn, slugify } from "@/lib/utils";
import { useToast } from "@/components/providers/ToastProvider";
import { useRouter } from "next/navigation";

type Collection = {
  id: string; name: string; slug: string; description: string | null;
  imageUrl: string | null; sortOrder: number; isActive: boolean; productIds: string[];
};
type ProductOption = { id: string; name: string };

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="btn-primary btn-sm">{pending ? "SAVING…" : label}</button>;
}

export function CollectionManager({ collections, products }: { collections: Collection[]; products: ProductOption[] }) {
  const [editing, setEditing] = useState<Collection | null>(null);
  const [showForm, setShowForm] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  return (
    <>
      <div className="mb-5 flex justify-end">
        <button onClick={() => { setEditing(null); setShowForm(true); }} className="btn-primary"><Plus size={15} /> ADD COLLECTION</button>
      </div>
      {showForm && (
        <CollectionForm
          key={editing?.id ?? "new"}
          collection={editing}
          products={products}
          onDone={() => { setShowForm(false); setEditing(null); router.refresh(); }}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      )}
      <div className="surface-card overflow-x-auto">
        <table className="w-full min-w-[700px] text-left text-xs">
          <thead className="border-b border-line text-[10px] uppercase tracking-wider text-muted">
            <tr><th className="px-4 py-3">Collection</th><th className="px-4 py-3">Slug</th><th className="px-4 py-3">Pieces</th><th className="px-4 py-3">Order</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Actions</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {collections.map((collection) => (
              <tr key={collection.id} className="hover:bg-surface/50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-11 w-14 shrink-0 overflow-hidden bg-surface">
                      {collection.imageUrl && <Image src={collection.imageUrl} alt="" fill sizes="56px" className="object-cover" />}
                    </div>
                    <div><p className="font-semibold text-chalk">{collection.name}</p><p className="mt-0.5 line-clamp-1 text-[10px] text-muted">{collection.description}</p></div>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted">/{collection.slug}</td>
                <td className="px-4 py-3 text-muted">{collection.productIds.length}</td>
                <td className="px-4 py-3 text-muted">{collection.sortOrder}</td>
                <td className="px-4 py-3"><span className={collection.isActive ? "text-success" : "text-muted"}>{collection.isActive ? "Visible" : "Hidden"}</span></td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button onClick={() => { setEditing(collection); setShowForm(true); }} aria-label="Edit" className="p-1.5 text-muted hover:text-mustard"><Pencil size={15} /></button>
                    <button
                      onClick={async () => { if (!confirm(`Delete ${collection.name}?`)) return; try { await deleteCollectionAction(collection.id); toast("Collection deleted"); router.refresh(); } catch (error) { toast(error instanceof Error ? error.message : "Failed", "error"); } }}
                      aria-label="Delete" className="p-1.5 text-muted hover:text-danger"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {collections.length === 0 && <p className="p-10 text-center text-sm text-muted">No collections yet.</p>}
      </div>
    </>
  );
}

function CollectionForm({
  collection, products, onDone, onCancel,
}: {
  collection: Collection | null;
  products: ProductOption[];
  onDone: () => void;
  onCancel: () => void;
}) {
  const [state, action] = useActionState<ActionState, FormData>(async (prev, formData) => {
    const result = await saveCollectionAction(prev, formData);
    if (result.ok) onDone();
    return result;
  }, { ok: false });
  const [slugTouched, setSlugTouched] = useState(Boolean(collection));
  const [selected, setSelected] = useState<string[]>(collection?.productIds ?? []);

  return (
    <form action={action} className="surface-card mb-6 p-6">
      <div className="flex items-center justify-between">
        <h2 className="display text-xl">{collection ? "EDIT COLLECTION" : "NEW COLLECTION"}</h2>
        <button type="button" onClick={onCancel} aria-label="Cancel"><X size={20} className="text-muted hover:text-chalk" /></button>
      </div>
      <input type="hidden" name="id" value={collection?.id ?? ""} />
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="col-name">Name *</label>
          <input id="col-name" name="name" defaultValue={collection?.name} className={cn("field", state.errors?.name && "border-danger")} onChange={(event) => { if (!slugTouched) { const input = document.getElementById("col-slug") as HTMLInputElement; if (input) input.value = slugify(event.target.value); } }} />
          <span className="field-error">{state.errors?.name}</span>
        </div>
        <div>
          <label className="field-label" htmlFor="col-slug">Slug *</label>
          <input id="col-slug" name="slug" defaultValue={collection?.slug} className={cn("field", state.errors?.slug && "border-danger")} onChange={() => setSlugTouched(true)} />
          <span className="field-error">{state.errors?.slug}</span>
        </div>
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="col-desc">Description</label>
          <input id="col-desc" name="description" defaultValue={collection?.description ?? ""} className="field" />
        </div>
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="col-image">Image URL</label>
          <input id="col-image" name="imageUrl" defaultValue={collection?.imageUrl ?? ""} className="field" placeholder="/images/products/…" />
        </div>
        <div>
          <label className="field-label" htmlFor="col-order">Sort order</label>
          <input id="col-order" name="sortOrder" type="number" defaultValue={collection?.sortOrder ?? 0} className="field" />
        </div>
        <label className="flex items-end gap-3 pb-3 text-sm text-muted">
          <input type="checkbox" name="isActive" defaultChecked={collection?.isActive ?? true} className="h-4 w-4 accent-[#F5B900]" /> Visible
        </label>
      </div>
      <div className="mt-6">
        <p className="field-label">Products in this collection</p>
        <div className="mt-2 grid max-h-52 gap-1 overflow-y-auto border border-line p-2 sm:grid-cols-2">
          {products.map((product) => (
            <label key={product.id} className="flex cursor-pointer items-center gap-2 px-2 py-1.5 text-xs text-muted hover:text-chalk">
              <input
                type="checkbox"
                name="productIds"
                value={product.id}
                checked={selected.includes(product.id)}
                onChange={() => setSelected((current) => current.includes(product.id) ? current.filter((id) => id !== product.id) : [...current, product.id])}
                className="h-3.5 w-3.5 accent-[#F5B900]"
              />
              <span className="truncate">{product.name}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="btn-outline btn-sm">CANCEL</button>
        <Submit label="SAVE COLLECTION" />
      </div>
    </form>
  );
}
