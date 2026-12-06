"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { saveSettingAction } from "@/app/actions/admin";
import type { ActionState } from "@/app/actions/auth";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/providers/ToastProvider";

function Submit() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="btn-primary btn-sm">{pending ? "SAVING…" : "SAVE CHANGES"}</button>;
}

export function JsonSettingEditor({
  title,
  description,
  settingKey,
  group,
  value,
}: {
  title: string;
  description: string;
  settingKey: string;
  group: string;
  value: unknown;
}) {
  const { toast } = useToast();
  const [state, action] = useActionState<ActionState, FormData>(async (prev, formData) => {
    const result = await saveSettingAction(prev, formData);
    if (result.ok) toast(result.message ?? "Saved");
    return result;
  }, { ok: false });
  const [text, setText] = useState(JSON.stringify(value, null, 2));

  return (
    <form action={action} className="surface-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="display text-xl">{title}</h2>
          <p className="mt-2 max-w-2xl text-xs text-muted">{description}</p>
        </div>
        <Submit />
      </div>
      <input type="hidden" name="key" value={settingKey} />
      <input type="hidden" name="group" value={group} />
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows={16}
        spellCheck={false}
        aria-label={`${title} JSON`}
        className={cn("mt-5 w-full bg-ink p-4 font-mono text-xs leading-relaxed text-chalk focus:outline-none focus:ring-1 focus:ring-mustard", state.errors?.value && "border border-danger")}
      />
      {state.errors?.value && <p className="field-error">{state.errors.value}</p>}
      {state.ok && state.message && <p className="mt-2 text-xs text-success">{state.message}</p>}
      <p className="mt-3 text-[11px] text-muted">Changes take effect across the storefront immediately after saving. Keep the JSON structure intact.</p>
    </form>
  );
}
