"use client";

import { useState } from "react";
import { useToast } from "@/components/providers/ToastProvider";

export function ProfileForm({ initialName, initialEmail }: { initialName: string; initialEmail: string }) {
  const { toast } = useToast();
  const [name, setName] = useState(initialName);
  return (
    <form className="surface-card space-y-4 p-6" onSubmit={(e) => { e.preventDefault(); toast("Demo frontend only — profile isn't saved yet.", "error"); }}>
      <div>
        <label className="field-label">Name</label>
        <input className="field-input" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label className="field-label">Email</label>
        <input className="field-input" value={initialEmail} disabled />
      </div>
      <button className="btn-primary" type="submit">SAVE (DEMO)</button>
    </form>
  );
}
