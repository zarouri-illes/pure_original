"use client";
import { useState, useTransition } from "react";
import { useToast } from "@/components/providers/ToastProvider";
import { submitContactMessage } from "@/actions/contact";

export function ContactForm() {
  const { toast } = useToast();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [phone, setPhone] = useState(""); const [message, setMessage] = useState("");
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        startTransition(async () => {
          const result = await submitContactMessage({ name, email, phone, message });
          if (result.ok) {
            toast(result.message, "success");
            setName(""); setEmail(""); setPhone(""); setMessage("");
          } else {
            setError(result.message);
            toast(result.message, "error");
          }
        });
      }}
    >
      <div><label className="field-label">Nom</label><input className="field-input" value={name} onChange={(e) => setName(e.target.value)} required /></div>
      <div><label className="field-label">E-mail</label><input className="field-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
      <div><label className="field-label">Téléphone</label><input className="field-input" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
      <div><label className="field-label">Message</label><textarea className="field-input min-h-32" value={message} onChange={(e) => setMessage(e.target.value)} required /></div>
      {error && <p className="text-sm text-danger">{error}</p>}
      <button className="btn-primary" type="submit" disabled={pending}>{pending ? "ENVOI…" : "ENVOYER"}</button>
    </form>
  );
}
