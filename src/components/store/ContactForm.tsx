"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { contactAction } from "@/app/actions/customer";
import type { ActionState } from "@/app/actions/auth";
import { cn } from "@/lib/utils";

function Submit() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="btn-primary mt-2">{pending ? "SENDING…" : "SEND MESSAGE"}</button>;
}

export function ContactForm() {
  const [state, action] = useActionState<ActionState, FormData>(contactAction, { ok: false });
  return (
    <form action={action} className="surface-card p-6 sm:p-8">
      <h2 className="display text-xl">SEND US A NOTE</h2>
      {state.errors?.form && <p className="mt-4 border border-danger/40 bg-danger/10 p-3 text-xs text-danger">{state.errors.form}</p>}
      {state.ok && state.message && <p className="mt-4 border border-success/40 bg-success/10 p-3 text-xs text-success">{state.message}</p>}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="contact-name">Your name</label>
          <input id="contact-name" name="name" className={cn("field", state.errors?.name && "border-danger")} />
          {state.errors?.name && <span className="field-error">{state.errors.name}</span>}
        </div>
        <div>
          <label className="field-label" htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" className={cn("field", state.errors?.email && "border-danger")} />
          {state.errors?.email && <span className="field-error">{state.errors.email}</span>}
        </div>
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="contact-subject">Subject (optional)</label>
          <input id="contact-subject" name="subject" className="field" />
        </div>
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows={6} className={cn("field resize-none", state.errors?.message && "border-danger")} placeholder="Tell us what's on your mind…" />
          {state.errors?.message && <span className="field-error">{state.errors.message}</span>}
        </div>
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
      </div>
      <Submit />
      <p className="mt-3 text-[11px] text-muted">Your message is stored securely and only visible to our team.</p>
    </form>
  );
}
