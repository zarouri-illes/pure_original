"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { useFormStatus } from "react-dom";
import { Plus, Pencil, Power, Trash2, X } from "lucide-react";
import { saveCategoryAction, toggleCategoryAction, deleteCategoryAction } from "@/app/actions/admin";
import type { ActionState } from "@/app/actions/auth";
import { cn, slugify } from "@/lib/utils";
import { useToast } from "@/components/providers/ToastProvider";
import { useRouter } from "next/navigation";

type Category = {
  id: string; name: string; slug: string; description: string | null;
  imageUrl: string | null; sortOrder: number; isActive: boolean; count: number;
};

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="btn-primary btn-sm">{pending ? "SAVING…" : label}</button>;
}

export function CategoryManager({ categories }: { categories: Category[] }) {
  const [editing, setEditing] = useState<Category | null>(null);
  const [showForm, setShowForm] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  return (
    <>
      <div className="mb-5 flex justify-end">
        <button onClick={() => { setEditing(null); setShowForm(true); }} className="btn-primary"><Plus size={15} /> ADD CATEGORY</button>
      </div>

      {showForm && (
        <CategoryForm
          key={editing?.id ?? "new"}
          category={editing}
          onDone={() => { setShowForm(false); setEditing(null); router.refresh(); }}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      )}

      <div className="surface-card overflow-x-auto">
        <table className="w-full min-w-[700px] text-left text-xs">
          <thead className="border-b border-line text-[10px] uppercase tracking-wider text-muted">
            <tr><th className="px-4 py-3">Category</th><th className="px-4 py-3">Slug</th><th className="px-4 py-3">Order</th><th className="px-4 py-3">Products</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Actions</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {categories.map((category) => (
              <tr key={category.id} className="hover:bg-surface/50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-11 w-14 shrink-0 overflow-hidden bg-surface">
                      {category.imageUrl && <Image src={category.imageUrl} alt="" fill sizes="56px" className="object-cover" />}
                    </div>
                    <div><p className="font-semibold text-chalk">{category.name}</p><p className="mt-0.5 line-clamp-1 text-[10px] text-muted">{category.description}</p></div>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted">/{category.slug}</td>
                <td className="px-4 py-3 text-muted">{category.sortOrder}</td>
                <td className="px-4 py-3 text-muted">{category.count}</td>
                <td className="px-4 py-3"><span className={category.isActive ? "text-success" : "text-muted"}>{category.isActive ? "Active" : "Hidden"}</span></td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button onClick={() => { setEditing(category); setShowForm(true); }} aria-label="Edit" className="p-1.5 text-muted hover:text-mustard"><Pencil size={15} /></button>
                    <button
                      onClick={async () => { await toggleCategoryAction(category.id); toast("Visibility updated"); router.refresh(); }}
                      aria-label="Toggle visibility" className="p-1.5 text-muted hover:text-chalk"><Power size={15} /></button>
                    <button
                      onClick={async () => {
                        if (!confirm(`Delete ${category.name}?`)) return;
                        try { await deleteCategoryAction(category.id); toast("Category deleted"); router.refresh(); }
                        catch (error) { toast(error instanceof Error ? error.message : "Delete failed", "error"); }
                      }}
                      aria-label="Delete" className="p-1.5 text-muted hover:text-danger"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {categories.length === 0 && <p className="p-10 text-center text-sm text-muted">No categories yet.</p>}
      </div>
    </>
  );
}

function CategoryForm({
  category,
  onDone,
  onCancel,
}: {
  category: Category | null;
  onDone: () => void;
  onCancel: () => void;
}) {
  const [state, action] = useActionState<ActionState, FormData>(async (prev, formData) => {
    const result = await saveCategoryAction(prev, formData);
    if (result.ok) onDone();
    return result;
  }, { ok: false });
  const [slugTouched, setSlugTouched] = useState(Boolean(category));
  const router = useRouter();

  return (
    <form action={action} className="surface-card mb-6 p-6">
      <div className="flex items-center justify-between">
        <h2 className="display text-xl">{category ? "EDIT CATEGORY" : "NEW CATEGORY"}</h2>
        <button type="button" onClick={onCancel} aria-label="Cancel"><X size={20} className="text-muted hover:text-chalk" /></button>
      </div>
      <input type="hidden" name="id" value={category?.id ?? ""} />
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="cat-name">Name *</label>
          <input id="cat-name" name="name" defaultValue={category?.name} className={cn("field", state.errors?.name && "border-danger")} onChange={(event) => { if (!slugTouched) { const input = document.getElementById("cat-slug") as HTMLInputElement; if (input) input.value = slugify(event.target.value); } }} />
          <span className="field-error">{state.errors?.name}</span>
        </div>
        <div>
          <label className="field-label" htmlFor="cat-slug">Slug *</label>
          <input id="cat-slug" name="slug" defaultValue={category?.slug} className={cn("field", state.errors?.slug && "border-danger")} onChange={() => setSlugTouched(true)} />
          <span className="field-error">{state.errors?.slug}</span>
        </div>
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="cat-desc">Description</label>
          <input id="cat-desc" name="description" defaultValue={category?.description ?? ""} className="field" />
        </div>
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="cat-image">Image URL</label>
          <input id="cat-image" name="imageUrl" defaultValue={category?.imageUrl ?? ""} className="field" placeholder="/images/products/…" />
        </div>
        <div>
          <label className="field-label" htmlFor="cat-order">Sort order</label>
          <input id="cat-order" name="sortOrder" type="number" defaultValue={category?.sortOrder ?? 0} className="field" />
        </div>
        <label className="flex items-end gap-3 pb-3 text-sm text-muted">
          <input type="checkbox" name="isActive" defaultChecked={category?.isActive ?? true} className="h-4 w-4 accent-[#F5B900]" /> Active
        </label>
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="btn-outline btn-sm">CANCEL</button>
        <Submit label="SAVE CATEGORY" />
      </div>
    </form>
  );
}
