"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { updateOrderStatusAction, updateOrderNoteAction, cancelOrderAction } from "@/app/actions/admin";
import type { ActionState } from "@/app/actions/auth";
import { STATUS_LABELS, ORDER_STATUSES } from "@/lib/constants";
import { useToast } from "@/components/providers/ToastProvider";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="btn-primary btn-sm">{pending ? "SAVING…" : label}</button>;
}

export function OrderStatusForm({
  orderId,
  current,
}: {
  orderId: string;
  current: string;
}) {
  const [state, action] = useActionState<ActionState, FormData>(async (prev, formData) => {
    const result = await updateOrderStatusAction(prev, formData);
    if (result.ok) router.refresh();
    return result;
  }, { ok: false });
  const [override, setOverride] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="orderId" value={orderId} />
      <input type="hidden" name="override" value={override ? "true" : "false"} />
      <div>
        <label className="field-label" htmlFor="status">New status</label>
        <select id="status" name="status" defaultValue={current} className="field py-2 text-xs">
          {ORDER_STATUSES.map((status) => <option key={status} value={status}>{STATUS_LABELS[status] ?? status}</option>)}
        </select>
      </div>
      <div>
        <label className="field-label" htmlFor="status-note">Note (optional)</label>
        <input id="status-note" name="note" className="field py-2 text-xs" placeholder="e.g. handed to courier" />
      </div>
      <label className="flex items-center gap-2 text-[11px] text-muted">
        <input type="checkbox" checked={override} onChange={(event) => setOverride(event.target.checked)} className="h-3.5 w-3.5 accent-[#F5B900]" />
        Override workflow rules
      </label>
      {state.errors?.form && <p className="text-xs text-danger">{state.errors.form}</p>}
      {state.ok && state.message && <p className="text-xs text-success">{state.message}</p>}
      <Submit label="UPDATE STATUS" />
    </form>
  );
}

export function OrderNoteForm({ orderId, note }: { orderId: string; note: string | null }) {
  const [state, action] = useActionState<ActionState, FormData>(async (prev, formData) => {
    const result = await updateOrderNoteAction(prev, formData);
    if (result.ok) { toast(result.message ?? "Saved"); router.refresh(); }
    return result;
  }, { ok: false });
  const { toast } = useToast();
  const router = useRouter();
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="orderId" value={orderId} />
      <label className="field-label" htmlFor="internal-note">Internal note</label>
      <textarea id="internal-note" name="internalNote" defaultValue={note ?? ""} rows={3} className={cn("field resize-none text-xs", state.errors?.form && "border-danger")} placeholder="Only your team can see this." />
      <Submit label="SAVE NOTE" />
    </form>
  );
}

export function PrintButton() {
  return <button onClick={() => window.print()} className="btn-outline btn-sm">PRINT</button>;
}

export function CancelOrderButton({ orderId }: { orderId: string }) {
  const { toast } = useToast();
  const router = useRouter();
  return (
    <button
      onClick={async () => {
        if (!confirm("Cancel this order? Stock will be returned automatically.")) return;
        try {
          await cancelOrderAction(orderId);
          toast("Order cancelled and stock restored");
          router.refresh();
        } catch (error) {
          toast(error instanceof Error ? error.message : "Could not cancel", "error");
        }
      }}
      className="btn-outline btn-sm border-danger/50 text-danger hover:border-danger"
    >
      CANCEL ORDER
    </button>
  );
}
