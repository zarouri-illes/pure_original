"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";
import { updateOrderFulfillment } from "@/actions/orders";
import { ALLOWED_TRANSITIONS, PAYMENT_STATUSES, STATUS_LABELS } from "@/lib/constants";

const PAYMENT_STATUS_LABELS: Record<string, string> = {
  PENDING: "En attente",
  PAID: "Payé",
  UNPAID: "Non payé",
  FAILED: "Échoué",
  REFUNDED: "Remboursé",
};

const selectClass = "w-full rounded border border-line bg-charcoal px-3 py-2.5 text-sm text-chalk focus:border-mustard focus:outline-none";

export function OrderActions({ orderId, status, paymentStatus }: { orderId: string; status: string; paymentStatus: string }) {
  const router = useRouter();
  const [currentStatus, setCurrentStatus] = useState(status);
  const [currentPaymentStatus, setCurrentPaymentStatus] = useState(paymentStatus);
  const [nextStatus, setNextStatus] = useState(status);
  const [nextPaymentStatus, setNextPaymentStatus] = useState(paymentStatus);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const allowedNext = ALLOWED_TRANSITIONS[currentStatus] ?? [];
  const statusOptions = [currentStatus, ...allowedNext.filter((value) => value !== currentStatus)];
  const hasChanges = nextStatus !== currentStatus || nextPaymentStatus !== currentPaymentStatus;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setMessage(null);
    if (!hasChanges) {
      setMessage({ ok: false, text: "Aucune modification à enregistrer." });
      return;
    }
    setSaving(true);
    const result = await updateOrderFulfillment(orderId, {
      ...(nextStatus !== currentStatus ? { status: nextStatus } : {}),
      ...(nextPaymentStatus !== currentPaymentStatus ? { paymentStatus: nextPaymentStatus } : {}),
    });
    setSaving(false);
    if (result.ok) {
      setCurrentStatus(nextStatus);
      setCurrentPaymentStatus(nextPaymentStatus);
      setMessage({ ok: true, text: result.message });
      router.refresh();
    } else {
      setMessage({ ok: false, text: result.message });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">Statut de la commande</label>
        <select
          className={selectClass}
          value={nextStatus}
          onChange={(event) => setNextStatus(event.target.value)}
          disabled={allowedNext.length === 0}
        >
          {statusOptions.map((value) => (
            <option key={value} value={value}>
              {STATUS_LABELS[value] ?? value}{value === currentStatus ? " (actuel)" : ""}
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-[11px] text-muted">
          {allowedNext.length
            ? `Étapes suivantes possibles : ${allowedNext.map((value) => STATUS_LABELS[value] ?? value).join(", ")}.`
            : "Statut final : aucune transition supplémentaire n'est autorisée."}
        </p>
      </div>

      <div>
        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">Statut du paiement</label>
        <select
          className={selectClass}
          value={nextPaymentStatus}
          onChange={(event) => setNextPaymentStatus(event.target.value)}
        >
          {PAYMENT_STATUSES.map((value) => (
            <option key={value} value={value}>
              {PAYMENT_STATUS_LABELS[value] ?? value}
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-[11px] text-muted">À mettre à jour manuellement à la réception du paiement (COD ou en ligne).</p>
      </div>

      {message && (
        <p className={`rounded border px-3 py-2 text-xs ${message.ok ? "border-green/40 bg-green/10 text-green" : "border-danger/40 bg-danger/10 text-danger"}`}>
          {message.text}
        </p>
      )}

      <button type="submit" disabled={saving || !hasChanges} className="btn-primary inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm disabled:opacity-50">
        <Save size={16} /> {saving ? "Enregistrement…" : "Mettre à jour la commande"}
      </button>
    </form>
  );
}
