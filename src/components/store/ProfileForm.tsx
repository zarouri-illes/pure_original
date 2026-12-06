"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { updateProfileAction } from "@/app/actions/auth";
import type { ActionState } from "@/app/actions/auth";
import { cn } from "@/lib/utils";

function Submit() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="btn-primary mt-6">{pending ? "SAVING…" : "SAVE CHANGES"}</button>;
}

export function ProfileForm({ user }: { user: { name: string; email: string; phone: string } }) {
  const [state, action] = useActionState<ActionState, FormData>(updateProfileAction, { ok: false });
  return (
    <div className="surface-card p-6">
      <h2 className="display text-xl">PROFILE DETAILS</h2>
      <form action={action} className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="profile-name">Name</label>
          <input id="profile-name" name="name" defaultValue={user.name} className={cn("field", state.errors?.name && "border-danger")} />
          {state.errors?.name && <span className="field-error">{state.errors.name}</span>}
        </div>
        <div>
          <label className="field-label" htmlFor="profile-email">Email</label>
          <input id="profile-email" value={user.email} disabled className="field opacity-60" />
        </div>
        <div>
          <label className="field-label" htmlFor="profile-phone">Phone</label>
          <input id="profile-phone" name="phone" defaultValue={user.phone} className="field" />
        </div>
        <div className="sm:col-span-2">
          {state.message && <p className={cn("text-sm", state.ok ? "text-success" : "text-danger")}>{state.message}</p>}
          <Submit />
        </div>
      </form>
    </div>
  );
}
