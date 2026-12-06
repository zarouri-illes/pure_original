"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { AlertTriangle } from "lucide-react";
import type { ActionState } from "@/app/actions/auth";
import { cn } from "@/lib/utils";

const initialState: ActionState = { ok: false };

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="btn-primary w-full py-3.5">{pending ? "ONE SEC…" : label}</button>;
}

export function AuthForm({
  action,
  mode,
  next,
}: {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  mode: "login" | "register" | "forgot";
  next?: string;
}) {
  const [state, formAction] = useActionState(action, initialState);

  const copy = {
    login: { eyebrow: "welcome back", title: "LOG IN", submit: "LOG IN" },
    register: { eyebrow: "join the crew", title: "CREATE ACCOUNT", submit: "CREATE ACCOUNT" },
    forgot: { eyebrow: "no worries", title: "RESET PASSWORD", submit: "SEND LINK" },
  }[mode];

  return (
    <div className="mx-auto w-full max-w-md border border-line bg-charcoal p-7 sm:p-9">
      <p className="eyebrow text-xl">{copy.eyebrow}</p>
      <h1 className="display mt-2 text-4xl underline-mark inline-block">{copy.title}</h1>
      <p className="mt-5 text-sm text-muted">
        {mode === "login"
          ? "Sign in to see your orders and saved pieces."
          : mode === "register"
            ? "Save favourites and keep track of your orders."
            : "Enter your email and we'll help you get back in."}
      </p>

      <form action={formAction} className="mt-7 space-y-4">
        {next && <input type="hidden" name="next" value={next} />}
        {state.errors?.form && (
          <div className="flex gap-2 border border-danger/40 bg-danger/10 p-3 text-xs text-danger">
            <AlertTriangle size={15} className="shrink-0" /> {state.errors.form}
          </div>
        )}
        {state.message && <p className="border border-success/40 bg-success/10 p-3 text-xs text-success">{state.message}</p>}

        {mode === "register" && (
          <div>
            <label className="field-label" htmlFor="name">Full name</label>
            <input id="name" name="name" className={cn("field", state.errors?.name && "border-danger")} autoComplete="name" />
            {state.errors?.name && <span className="field-error">{state.errors.name}</span>}
          </div>
        )}

        <div>
          <label className="field-label" htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" className={cn("field", state.errors?.email && "border-danger")} autoComplete="email" />
          {state.errors?.email && <span className="field-error">{state.errors.email}</span>}
        </div>

        {mode !== "forgot" && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="field-label mb-0" htmlFor="password">Password</label>
              {mode === "login" && <Link href="/forgot-password" className="text-[11px] text-muted hover:text-mustard">Forgot password?</Link>}
            </div>
            <input id="password" name="password" type="password" className={cn("field", state.errors?.password && "border-danger")} autoComplete={mode === "login" ? "current-password" : "new-password"} />
            {state.errors?.password && <span className="field-error">{state.errors.password}</span>}
          </div>
        )}

        {mode === "register" && (
          <div>
            <label className="field-label" htmlFor="phone">Phone (optional)</label>
            <input id="phone" name="phone" className="field" autoComplete="tel" />
          </div>
        )}

        <Submit label={copy.submit} />
      </form>

      <div className="mt-6 border-t border-line pt-5 text-center text-sm text-muted">
        {mode === "login" && <><p>New here? <Link href="/register" className="font-semibold text-mustard hover:underline">Create an account</Link></p><p className="mt-2">Just browsing? <Link href="/shop" className="hover:text-chalk">Continue as guest</Link></p></>}
        {mode === "register" && <p>Already have an account? <Link href="/login" className="font-semibold text-mustard hover:underline">Log in</Link></p>}
        {mode === "forgot" && <Link href="/login" className="font-semibold text-mustard hover:underline">Back to login</Link>}
      </div>
    </div>
  );
}
