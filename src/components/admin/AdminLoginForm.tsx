"use client";

import Image from "next/image";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { adminLoginAction } from "@/app/actions/auth";
import type { ActionState } from "@/app/actions/auth";
import { cn } from "@/lib/utils";

function Submit() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="btn-primary w-full py-3.5">{pending ? "CHECKING…" : "ENTER THE BACK ROOM"}</button>;
}

export function AdminLoginForm() {
  const [state, action] = useActionState<ActionState, FormData>(adminLoginAction, { ok: false });
  return (
    <div className="mx-auto w-full max-w-md border border-line bg-charcoal p-8">
      <Image src="/images/logo.webp" alt="pure_original" width={88} height={88} className="mx-auto h-24 w-24" />
      <p className="hand mt-4 text-center text-2xl text-mustard">the back room</p>
      <h1 className="display mt-1 text-center text-4xl">ADMIN LOGIN</h1>
      <p className="mt-4 text-center text-xs text-muted">Staff only. This area is protected on the server.</p>
      <form action={action} className="mt-7 space-y-4">
        {state.errors?.form && <div className="flex gap-2 border border-danger/40 bg-danger/10 p-3 text-xs text-danger"><AlertTriangle size={15} className="shrink-0" />{state.errors.form}</div>}
        <div>
          <label className="field-label" htmlFor="admin-email">Email</label>
          <input id="admin-email" name="email" type="email" className={cn("field", state.errors?.email && "border-danger")} />
          {state.errors?.email && <span className="field-error">{state.errors.email}</span>}
        </div>
        <div>
          <label className="field-label" htmlFor="admin-password">Password</label>
          <input id="admin-password" name="password" type="password" className={cn("field", state.errors?.password && "border-danger")} />
          {state.errors?.password && <span className="field-error">{state.errors.password}</span>}
        </div>
        <Submit />
      </form>
      <p className="mt-6 text-center text-[11px] text-muted">Demo: owner@pureoriginal.store / admin12345</p>
      <Link href="/" className="mt-4 flex items-center justify-center gap-2 text-xs text-muted hover:text-mustard"><ArrowLeft size={14} /> BACK TO STORE</Link>
    </div>
  );
}
