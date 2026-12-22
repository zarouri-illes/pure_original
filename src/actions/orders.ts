"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDbAsync } from "@/db";
import { orders as ordersTable, ORDER_STATUSES, PAYMENT_STATUSES } from "@/db/schema";
import { ALLOWED_TRANSITIONS, STATUS_LABELS } from "@/lib/constants";

export type OrderActionState = { ok: boolean; message: string };

export async function updateOrderFulfillment(
  orderId: string,
  input: { status?: string; paymentStatus?: string },
): Promise<OrderActionState> {
  if (!orderId || typeof orderId !== "string") {
    return { ok: false, message: "Commande invalide." };
  }
  const nextStatus = input.status;
  const nextPaymentStatus = input.paymentStatus;

  if (nextStatus !== undefined && !ORDER_STATUSES.includes(nextStatus as (typeof ORDER_STATUSES)[number])) {
    return { ok: false, message: "Statut de commande invalide." };
  }
  if (nextPaymentStatus !== undefined && !PAYMENT_STATUSES.includes(nextPaymentStatus as (typeof PAYMENT_STATUSES)[number])) {
    return { ok: false, message: "Statut de paiement invalide." };
  }

  try {
    const db = await getDbAsync();
    const rows = await db.select().from(ordersTable).where(eq(ordersTable.id, orderId)).limit(1);
    const existing = rows[0];
    if (!existing) return { ok: false, message: "Commande introuvable." };

    const changes: { status?: typeof existing.status; paymentStatus?: typeof existing.paymentStatus; updatedAt: string } = {
      updatedAt: new Date().toISOString(),
    };

    if (nextStatus && nextStatus !== existing.status) {
      const allowed = ALLOWED_TRANSITIONS[existing.status] ?? [];
      if (!allowed.includes(nextStatus)) {
        const allowedLabels = allowed.length ? allowed.map((status) => STATUS_LABELS[status] ?? status).join(", ") : "aucune";
        return {
          ok: false,
          message: `Transition impossible depuis « ${STATUS_LABELS[existing.status] ?? existing.status} ». Étapes autorisées : ${allowedLabels}.`,
        };
      }
      changes.status = nextStatus as typeof existing.status;
    }

    if (nextPaymentStatus && nextPaymentStatus !== existing.paymentStatus) {
      changes.paymentStatus = nextPaymentStatus as typeof existing.paymentStatus;
    }

    if (changes.status === undefined && changes.paymentStatus === undefined) {
      return { ok: true, message: "Aucune modification à enregistrer." };
    }

    await db.update(ordersTable).set(changes).where(eq(ordersTable.id, orderId));
    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${orderId}`);
    revalidatePath("/admin");
    return { ok: true, message: "Commande mise à jour." };
  } catch (error) {
    console.error("[orders] update failed:", error);
    return { ok: false, message: "Impossible de mettre à jour la commande pour le moment." };
  }
}
