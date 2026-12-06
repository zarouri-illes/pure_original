"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Plus, Power, X } from "lucide-react";
import { createTeamMemberAction, setUserActiveAction } from "@/app/actions/admin";
import type { ActionState } from "@/app/actions/auth";
import { useToast } from "@/components/providers/ToastProvider";
import { useRouter } from "next/navigation";

type Member = { id: string; name: string; email: string; role: string; isActive: boolean; createdAt: string };

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="btn-primary btn-sm">{pending ? "CREATING…" : label}</button>;
}

export function TeamManager({ members, currentUserId }: { members: Member[]; currentUserId: string }) {
  const [show, setShow] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  return (
    <>
      <div className="mb-5 flex justify-end">
        <button onClick={() => setShow(true)} className="btn-primary"><Plus size={15} /> ADD TEAM MEMBER</button>
      </div>
      {show && (
        <TeamForm
          onDone={() => { setShow(false); router.refresh(); }}
          onCancel={() => setShow(false)}
        />
      )}
      <div className="surface-card overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-xs">
          <thead className="border-b border-line text-[10px] uppercase tracking-wider text-muted">
            <tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Role</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Actions</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {members.map((member) => (
              <tr key={member.id} className="hover:bg-surface/50">
                <td className="px-4 py-3 font-semibold text-chalk">{member.name}{member.id === currentUserId && <span className="ml-2 text-[10px] text-mustard">(you)</span>}</td>
                <td className="px-4 py-3 text-muted">{member.email}</td>
                <td className="px-4 py-3"><span className="chip">{member.role}</span></td>
                <td className="px-4 py-3"><span className={member.isActive ? "text-success" : "text-danger"}>{member.isActive ? "Active" : "Disabled"}</span></td>
                <td className="px-4 py-3 text-right">
                  {member.id !== currentUserId && (
                    <button
                      onClick={async () => { await setUserActiveAction(member.id); toast("Access updated"); router.refresh(); }}
                      aria-label="Toggle access" className="p-1.5 text-muted hover:text-mustard"><Power size={15} /></button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function TeamForm({ onDone, onCancel }: { onDone: () => void; onCancel: () => void }) {
  const [state, action] = useActionState<ActionState, FormData>(async (prev, formData) => {
    const result = await createTeamMemberAction(prev, formData);
    if (result.ok) onDone();
    return result;
  }, { ok: false });
  return (
    <form action={action} className="surface-card mb-6 p-6">
      <div className="flex items-center justify-between">
        <h2 className="display text-xl">NEW TEAM MEMBER</h2>
        <button type="button" onClick={onCancel} aria-label="Cancel"><X size={20} className="text-muted" /></button>
      </div>
      {state.errors?.form && <p className="mt-4 text-xs text-danger">{state.errors.form}</p>}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div><label className="field-label" htmlFor="team-name">Name</label><input id="team-name" name="name" className="field" /></div>
        <div><label className="field-label" htmlFor="team-email">Email</label><input id="team-email" name="email" type="email" className="field" />{state.errors?.email && <span className="field-error">{state.errors.email}</span>}</div>
        <div><label className="field-label" htmlFor="team-password">Temporary password</label><input id="team-password" name="password" type="password" className="field" /></div>
        <div>
          <label className="field-label" htmlFor="team-role">Role</label>
          <select id="team-role" name="role" className="field"><option value="STAFF">Staff</option><option value="MANAGER">Manager</option><option value="OWNER">Owner</option></select>
        </div>
      </div>
      <p className="mt-4 text-[11px] text-muted">No public admin registration. Share the temporary password securely and ask them to change it.</p>
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="btn-outline btn-sm">CANCEL</button>
        <Submit label="CREATE MEMBER" />
      </div>
    </form>
  );
}
