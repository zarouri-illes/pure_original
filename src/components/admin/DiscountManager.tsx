"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Plus, Power, X } from "lucide-react";
import { saveDiscountAction, toggleDiscountAction } from "@/app/actions/admin";
import type { ActionState } from "@/app/actions/auth";
import { cn, formatMoney } from "@/lib/utils";
import { useToast } from "@/components/providers/ToastProvider";
import { useRouter } from "next/navigation";

type Discount = {
  id: string; code: string; description: string | null; type: string; value: number;
  minimumOrderValue: number; usageLimit: number | null; usedCount: number;
  startsAt: string | null; expiresAt: string | null; isActive: boolean;
};

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="btn-primary btn-sm">{pending ? "SAVING…" : label}</button>;
}

export function DiscountManager({ discounts }: { discounts: Discount[] }) {
  const [show, setShow] = useState(false);
  const [editing, setEditing] = useState<Discount | null>(null);
  const { toast } = useToast();
  const router = useRouter();

  return (
    <>
      <div className="mb-5 flex justify-end">
        <button onClick={() => { setEditing(null); setShow(true); }} className="btn-primary"><Plus size={15} /> ADD CODE</button>
      </div>
      {show && (
        <DiscountForm
          key={editing?.id ?? "new"}
          discount={editing}
          onDone={() => { setShow(false); setEditing(null); router.refresh(); }}
          onCancel={() => { setShow(false); setEditing(null); }}
        />
      )}
      <div className="surface-card overflow-x-auto">
        <table className="w-full min-w-[800px] text-left text-xs">
          <thead className="border-b border-line text-[10px] uppercase tracking-wider text-muted">
            <tr><th className="px-4 py-3">Code</th><th className="px-4 py-3">Value</th><th className="px-4 py-3">Min order</th><th className="px-4 py-3">Usage</th><th className="px-4 py-3">Valid</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Actions</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {discounts.map((discount) => (
              <tr key={discount.id} className="hover:bg-surface/50">
                <td className="px-4 py-3"><p className="font-bold text-mustard">{discount.code}</p><p className="text-[10px] text-muted">{discount.description}</p></td>
                <td className="px-4 py-3 text-chalk">{discount.type === "PERCENTAGE" ? `${discount.value}%` : formatMoney(discount.value)}</td>
                <td className="px-4 py-3 text-muted">{formatMoney(discount.minimumOrderValue)}</td>
                <td className="px-4 py-3 text-muted">{discount.usedCount}{discount.usageLimit ? ` / ${discount.usageLimit}` : " / ∞"}</td>
                <td className="px-4 py-3 text-muted">{discount.startsAt ? new Date(discount.startsAt).toLocaleDateString() : "—"} → {discount.expiresAt ? new Date(discount.expiresAt).toLocaleDateString() : "—"}</td>
                <td className="px-4 py-3"><span className={discount.isActive ? "text-success" : "text-muted"}>{discount.isActive ? "Active" : "Disabled"}</span></td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button onClick={async () => { await toggleDiscountAction(discount.id); toast("Discount updated"); router.refresh(); }} aria-label="Toggle" className="p-1.5 text-muted hover:text-mustard"><Power size={15} /></button>
                    <button onClick={() => { setEditing(discount); setShow(true); }} className="btn-outline btn-sm">EDIT</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {discounts.length === 0 && <p className="p-10 text-center text-sm text-muted">No discount codes yet.</p>}
      </div>
    </>
  );
}

function DiscountForm({
  discount, onDone, onCancel,
}: {
  discount: Discount | null;
  onDone: () => void;
  onCancel: () => void;
}) {
  const [state, action] = useActionState<ActionState, FormData>(async (prev, formData) => {
    const data = new FormData();
    formData.forEach((value, key) => data.append(key, value));
    const multiplied = formData.get("type") === "FIXED" ? 100 : 1;
    data.set("value", String(Math.round(Number(formData.get("value") ?? 0) * multiplied)));
    data.set("minimumOrderValue", String(Math.round(Number(formData.get("minimumOrderValue") ?? 0) * 100)));
    const result = await saveDiscountAction(prev, data);
    if (result.ok) onDone();
    return result;
  }, { ok: false });
  const toDate = (value: string | null) => value ? new Date(value).toISOString().slice(0, 10) : "";
  const [type, setType] = useState(discount?.type ?? "PERCENTAGE");
  return (
    <form action={action} className="surface-card mb-6 p-6">
      <div className="flex items-center justify-between">
        <h2 className="display text-xl">{discount ? "EDIT CODE" : "NEW CODE"}</h2>
        <button type="button" onClick={onCancel} aria-label="Cancel"><X size={20} className="text-muted" /></button>
      </div>
      <input type="hidden" name="id" value={discount?.id ?? ""} />
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="d-code">Code *</label>
          <input id="d-code" name="code" defaultValue={discount?.code} className={cn("field uppercase", state.errors?.code && "border-danger")} />
          <span className="field-error">{state.errors?.code}</span>
        </div>
        <div>
          <label className="field-label" htmlFor="d-type">Type</label>
          <select id="d-type" name="type" value={type} onChange={(event) => setType(event.target.value)} className="field"><option value="PERCENTAGE">Percentage</option><option value="FIXED">Fixed amount</option></select>
        </div>
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="d-desc">Description</label>
          <input id="d-desc" name="description" defaultValue={discount?.description ?? ""} className="field" />
        </div>
        <div>
          <label className="field-label" htmlFor="d-value">Value (%)</label>
          <input id="d-value" name="value" type="number" min="1" defaultValue={discount ? (discount.type === "FIXED" ? discount.value / 100 : discount.value) : 10} className="field" />
          <span className="field-error">{state.errors?.value}</span>
        </div>
        <div>
          <label className="field-label" htmlFor="d-min">Minimum order (major units)</label>
          <input id="d-min" name="minimumOrderValue" type="number" min="0" defaultValue={discount ? discount.minimumOrderValue / 100 : 0} className="field" />
        </div>
        <div>
          <label className="field-label" htmlFor="d-limit">Usage limit</label>
          <input id="d-limit" name="usageLimit" type="number" min="1" defaultValue={discount?.usageLimit ?? ""} className="field" />
        </div>
        <div>
          <label className="field-label" htmlFor="d-start">Starts at</label>
          <input id="d-start" name="startsAt" type="date" defaultValue={toDate(discount?.startsAt ?? null)} className="field" />
        </div>
        <div>
          <label className="field-label" htmlFor="d-end">Expires at</label>
          <input id="d-end" name="expiresAt" type="date" defaultValue={toDate(discount?.expiresAt ?? null)} className="field" />
        </div>
        <label className="flex items-end gap-3 pb-3 text-sm text-muted">
          <input type="checkbox" name="isActive" defaultChecked={discount?.isActive ?? true} className="h-4 w-4 accent-[#F5B900]" /> Active
        </label>
      </div>
      <p className="mt-3 text-[11px] text-muted">Fixed amounts are entered in major currency units. Server validates all rules at checkout.</p>
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="btn-outline btn-sm">CANCEL</button>
        <Submit label="SAVE CODE" />
      </div>
    </form>
  );
}
