"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { saveCustomerNoteAction } from "@/app/actions/admin";
import type { ActionState } from "@/app/actions/auth";
import { useToast } from "@/components/providers/ToastProvider";

function Submit() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="btn-primary btn-sm">{pending ? "SAVING…" : "SAVE NOTE"}</button>;
}

export function CustomerNoteForm({ userId }: { userId: string }) {
  const { toast } = useToast();
  const [state, action] = useActionState<ActionState, FormData>(async (prev, formData) => {
    const result = await saveCustomerNoteAction(prev, formData);
    if (result.ok) toast(result.message ?? "Saved");
    return result;
  }, { ok: false });
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="userId" value={userId} />
      <label className="field-label" htmlFor="customer-note">Note</label>
      <textarea id="customer-note" name="note" rows={3} className="field resize-none text-xs" placeholder="Internal context about this customer…" />
      {state.ok && state.message && <p className="text-xs text-success">{state.message}</p>}
      <Submit />
    </form>
  );
}
