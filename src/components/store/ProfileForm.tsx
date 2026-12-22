"use client";

import { useState } from "react";
import { useToast } from "@/components/providers/ToastProvider";

export function ProfileForm({ initialName, initialEmail }: { initialName: string; initialEmail: string }) {
  const { toast } = useToast();
  const [name, setName] = useState(initialName);
  return (
    <form className="surface-card space-y-4 p-6" onSubmit={(e) => { e.preventDefault(); toast("Démo statique — non enregistré.", "error"); }}>
      <div>
        <label className="field-label">Nom</label>
        <input className="field-input" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label className="field-label">E-mail</label>
        <input className="field-input" value={initialEmail} disabled />
      </div>
      <button className="btn-primary" type="submit">ENREGISTRER (DÉMO)</button>
    </form>
  );
}
