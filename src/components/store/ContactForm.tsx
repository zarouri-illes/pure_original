"use client";
import { useState } from "react";
import { useToast } from "@/components/providers/ToastProvider";

export function ContactForm() {
  const { toast } = useToast();
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [phone, setPhone] = useState(""); const [message, setMessage] = useState("");
  return (
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); toast("Message enregistré (démo).", "success"); setName(""); setEmail(""); setPhone(""); setMessage(""); }}>
      <div><label className="field-label">Nom</label><input className="field-input" value={name} onChange={(e) => setName(e.target.value)} required /></div>
      <div><label className="field-label">E-mail</label><input className="field-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
      <div><label className="field-label">Téléphone</label><input className="field-input" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
      <div><label className="field-label">Message</label><textarea className="field-input min-h-32" value={message} onChange={(e) => setMessage(e.target.value)} required /></div>
      <button className="btn-primary" type="submit">ENVOYER</button>
    </form>
  );
}
