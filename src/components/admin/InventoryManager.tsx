"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { useFormStatus } from "react-dom";
import { Plus, Minus, History, X } from "lucide-react";
import { adjustStockAction } from "@/app/actions/admin";
import type { ActionState } from "@/app/actions/auth";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/providers/ToastProvider";
import { useRouter } from "next/navigation";

type Row = {
  productId: string;
  name: string;
  image: string | null;
  stock: number;
  threshold: number;
  sizeMode: string;
  variants: { id: string; name: string; stock: number }[];
  recent: { change: number; reason: string; date: string; admin: string }[];
};

function Submit() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="btn-primary btn-sm">{pending ? "SAVING…" : "APPLY"}</button>;
}

export function InventoryManager({ rows }: { rows: Row[] }) {
  const [filter, setFilter] = useState<"all" | "low" | "out">("all");
  const [adjusting, setAdjusting] = useState<Row | null>(null);
  const [history, setHistory] = useState<Row | null>(null);
  const { toast } = useToast();
  const router = useRouter();

  const visible = rows.filter((row) => {
    if (filter === "low") return row.stock > 0 && row.stock <= row.threshold;
    if (filter === "out") return row.stock <= 0;
    return true;
  });

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {(["all", "low", "out"] as const).map((value) => (
            <button key={value} onClick={() => setFilter(value)} className={cn("chip", filter === value && "chip-active")}>
              {value === "all" ? "All" : value === "low" ? "Low stock" : "Out of stock"}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted">{visible.length} products shown</p>
      </div>

      <div className="surface-card overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-xs">
          <thead className="border-b border-line text-[10px] uppercase tracking-wider text-muted">
            <tr><th className="px-4 py-3">Product</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Stock</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Actions</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {visible.map((row) => (
              <tr key={row.productId} className="hover:bg-surface/50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-11 w-10 shrink-0 bg-[#e8e6e1]">{row.image && <Image src={row.image} alt="" fill sizes="40px" className="object-cover" />}</div>
                    <div><p className="font-semibold text-chalk">{row.name}</p>
                      {row.variants.length > 0 && <p className="mt-0.5 text-[10px] text-muted">{row.variants.map((variant) => `${variant.name}: ${variant.stock}`).join(" · ")}</p>}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted">{row.sizeMode === "NONE" ? "No size" : row.sizeMode === "SINGLE" ? "One size" : `${row.variants.length} sizes`}</td>
                <td className={cn("px-4 py-3 font-bold", row.stock <= 0 ? "text-danger" : row.stock <= row.threshold ? "text-mustard" : "text-chalk")}>{row.stock}</td>
                <td className="px-4 py-3 text-muted">{row.stock <= 0 ? "Out of stock" : row.stock <= row.threshold ? "Low stock" : "Healthy"}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => setAdjusting(row)} className="btn-outline btn-sm"><Plus size={12} /> ADJUST</button>
                    <button onClick={() => setHistory(row)} aria-label="Stock history" className="p-1.5 text-muted hover:text-mustard"><History size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && <p className="p-10 text-center text-sm text-muted">Nothing in this view.</p>}
      </div>

      {adjusting && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4" onClick={() => setAdjusting(null)}>
          <div className="w-full max-w-md border border-line bg-charcoal p-6" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div><h2 className="display text-xl">ADJUST STOCK</h2><p className="mt-1 text-xs text-muted">{adjusting.name}</p></div>
              <button onClick={() => setAdjusting(null)} aria-label="Close"><X size={20} className="text-muted" /></button>
            </div>
            <AdjustForm
              row={adjusting}
              onDone={(message) => { toast(message); setAdjusting(null); router.refresh(); }}
            />
          </div>
        </div>
      )}

      {history && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4" onClick={() => setHistory(null)}>
          <div className="w-full max-w-lg border border-line bg-charcoal p-6" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div><h2 className="display text-xl">STOCK HISTORY</h2><p className="mt-1 text-xs text-muted">{history.name}</p></div>
              <button onClick={() => setHistory(null)} aria-label="Close"><X size={20} className="text-muted" /></button>
            </div>
            <div className="mt-5 max-h-80 space-y-2 overflow-y-auto">
              {history.recent.length === 0 ? <p className="text-sm text-muted">No adjustments recorded.</p> : history.recent.map((entry, index) => (
                <div key={index} className="flex items-start justify-between gap-3 border border-line p-3 text-xs">
                  <div><p className="text-chalk">{entry.reason}</p><p className="mt-1 text-muted">{entry.date} · {entry.admin}</p></div>
                  <span className={cn("font-bold", entry.change > 0 ? "text-success" : "text-danger")}>{entry.change > 0 ? "+" : ""}{entry.change}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function AdjustForm({ row, onDone }: { row: Row; onDone: (message: string) => void }) {
  const [state, action] = useActionState<ActionState, FormData>(async (prev, formData) => {
    const result = await adjustStockAction(prev, formData);
    if (result.ok) onDone(result.message ?? "Stock updated");
    return result;
  }, { ok: false });
  const [variantId, setVariantId] = useState("");

  return (
    <form action={action} className="mt-5 space-y-4">
      <input type="hidden" name="productId" value={row.productId} />
      <input type="hidden" name="variantId" value={variantId} />
      {row.variants.length > 0 && (
        <div>
          <label className="field-label" htmlFor="variant">Size</label>
          <select id="variant" value={variantId} onChange={(event) => setVariantId(event.target.value)} className="field">
            <option value="">Product level</option>
            {row.variants.map((variant) => <option key={variant.id} value={variant.id}>{variant.name} ({variant.stock})</option>)}
          </select>
        </div>
      )}
      <div>
        <label className="field-label" htmlFor="change">Change (use − to remove)</label>
        <input id="change" name="change" type="number" className={cn("field", state.errors?.change && "border-danger")} required />
        <span className="field-error">{state.errors?.change}</span>
      </div>
      <div>
        <label className="field-label" htmlFor="reason">Reason *</label>
        <input id="reason" name="reason" className={cn("field", state.errors?.reason && "border-danger")} placeholder="New stock arrived, damaged item, stocktake…" />
        <span className="field-error">{state.errors?.reason}</span>
      </div>
      <p className="flex items-center gap-2 text-[11px] text-muted"><Minus size={12} /> Stock can never go below zero.</p>
      <Submit />
    </form>
  );
}
