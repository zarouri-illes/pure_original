import Link from "next/link";
import {
  ArrowLeft, Clock, CreditCard, Mail, MapPin, Package, Phone, StickyNote, Truck, User,
} from "lucide-react";
import { getAdminOrderById, getAdminOrderItems } from "@/lib/admin-data";
import { cn, formatDate, formatDateTime, formatMoney } from "@/lib/utils";
import { PAYMENT_LABELS, STATUS_LABELS } from "@/lib/constants";
import { OrderActions } from "./order-actions";

export const dynamic = "force-dynamic";

const PAYMENT_STATUS_LABELS: Record<string, string> = {
  PENDING: "En attente",
  PAID: "Payé",
  UNPAID: "Non payé",
  FAILED: "Échoué",
  REFUNDED: "Remboursé",
};

const ORDER_FLOW = ["PENDING", "CONFIRMED", "PROCESSING", "READY", "SHIPPED", "DELIVERED"];

function statusClass(status: string) {
  if (status === "DELIVERED") return "border-green/40 bg-green/10 text-green";
  if (status === "CANCELLED" || status === "RETURNED") return "border-danger/40 bg-danger/10 text-danger";
  if (status === "SHIPPED" || status === "READY") return "border-chalk/30 bg-surface text-chalk";
  return "border-mustard/40 bg-mustard/10 text-mustard";
}

export default async function AdminOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [order, items] = await Promise.all([getAdminOrderById(id), getAdminOrderItems(id)]);

  if (!order) {
    return (
      <div className="max-w-4xl">
        <div className="flex items-center gap-3">
          <Link href="/admin/orders" className="p-2 text-chalk/60 transition-colors hover:text-mustard">
            <ArrowLeft size={18} />
          </Link>
          <div>
            <p className="eyebrow text-sm uppercase tracking-[0.14em] text-muted">Ventes</p>
            <h1 className="display inline-block text-2xl underline-mark sm:text-3xl">Commande introuvable</h1>
          </div>
        </div>
        <p className="mt-6 text-muted">Aucune commande n&apos;existe avec cet identifiant.</p>
        <Link href="/admin/orders" className="btn-outline mt-6 text-sm">Retour aux commandes</Link>
      </div>
    );
  }

  const isCancelledOrReturned = order.status === "CANCELLED" || order.status === "RETURNED";
  const currentStep = ORDER_FLOW.indexOf(order.status);
  const computedSubtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/admin/orders" className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted hover:text-mustard">
            <ArrowLeft size={15} /> Retour aux commandes
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="display text-3xl underline-mark sm:text-4xl">{order.orderNumber}</h1>
            <span className={cn("rounded border px-2.5 py-1 text-[11px] font-bold uppercase", statusClass(order.status))}>
              {STATUS_LABELS[order.status] ?? order.status}
            </span>
          </div>
          <p className="mt-2 text-sm text-muted">
            Passée le {formatDateTime(order.createdAt)} · {order.itemCount} article(s) · {formatMoney(order.total, "DZD")}
          </p>
        </div>
        <Link href="/admin/orders" className="btn-outline hidden text-xs sm:inline-flex">Toutes les commandes</Link>
      </div>

      <section className="surface-card p-5">
        <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Progression de la commande</p>
        {isCancelledOrReturned ? (
          <p className="text-sm font-bold text-danger">
            Cette commande est {order.status === "CANCELLED" ? "annulée" : "retournée"} — elle n&apos;est plus dans le flux de livraison.
          </p>
        ) : (
          <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {ORDER_FLOW.map((step, index) => {
              const done = index < currentStep;
              const current = index === currentStep;
              return (
                <li
                  key={step}
                  className={cn(
                    "rounded border px-3 py-2.5",
                    current ? "border-mustard bg-mustard/10" : done ? "border-green/30 bg-green/5" : "border-line bg-ink/30",
                  )}
                >
                  <p className={cn("text-[10px] font-black uppercase tracking-wider", current ? "text-mustard" : done ? "text-success" : "text-muted/70")}>
                    Étape {index + 1}
                  </p>
                  <p className={cn("mt-0.5 text-xs font-bold", current ? "text-chalk" : done ? "text-chalk/80" : "text-muted")}>
                    {STATUS_LABELS[step] ?? step}
                  </p>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-6">
          <section className="surface-card overflow-hidden">
            <div className="border-b border-line px-5 py-4">
              <h2 className="display text-lg text-chalk">Articles commandés</h2>
              <p className="text-xs text-muted">{items.length} ligne(s) de commande</p>
            </div>
            {items.length ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left">
                  <thead>
                    <tr className="border-b border-line bg-charcoal/60">
                      <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-muted">Produit</th>
                      <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-muted">Taille</th>
                      <th className="px-4 py-3 text-right text-[10px] font-bold uppercase tracking-wider text-muted">Prix unitaire</th>
                      <th className="px-4 py-3 text-center text-[10px] font-bold uppercase tracking-wider text-muted">Qté</th>
                      <th className="px-5 py-3 text-right text-[10px] font-bold uppercase tracking-wider text-muted">Total ligne</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {items.map((item) => (
                      <tr key={item.id}>
                        <td className="px-5 py-4">
                          {item.productId ? (
                            <Link href={`/admin/products/${item.productId}`} className="text-sm font-bold text-chalk hover:text-mustard">
                              {item.productName}
                            </Link>
                          ) : (
                            <span className="text-sm font-bold text-chalk">{item.productName}</span>
                          )}
                        </td>
                        <td className="px-4 py-4 text-sm text-muted">{item.variantName ?? "—"}</td>
                        <td className="px-4 py-4 text-right text-sm text-muted">{formatMoney(item.unitPrice, "DZD")}</td>
                        <td className="px-4 py-4 text-center text-sm text-chalk">{item.quantity}</td>
                        <td className="px-5 py-4 text-right text-sm font-bold text-chalk">{formatMoney(item.lineTotal, "DZD")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="px-5 py-10 text-center">
                <Package size={30} className="mx-auto text-muted/50" />
                <p className="mt-3 text-sm font-bold text-chalk">Aucune ligne d&apos;article enregistrée</p>
                <p className="mt-1 text-xs text-muted">Cette commande ne contient pas de détail produit (commande de démonstration ou importée sans lignes).</p>
              </div>
            )}
            <div className="border-t border-line bg-charcoal/30 px-5 py-4">
              <dl className="ml-auto max-w-xs space-y-2 text-sm">
                <div className="flex items-center justify-between gap-6">
                  <dt className="text-muted">Sous-total</dt>
                  <dd className="text-chalk">{formatMoney(order.subtotal || computedSubtotal, "DZD")}</dd>
                </div>
                <div className="flex items-center justify-between gap-6">
                  <dt className="text-muted">Livraison</dt>
                  <dd className="text-chalk">{order.shippingTotal === 0 ? "Offerte" : formatMoney(order.shippingTotal, "DZD")}</dd>
                </div>
                {order.discountTotal > 0 && (
                  <div className="flex items-center justify-between gap-6">
                    <dt className="text-muted">Remise{order.discountCode ? ` (${order.discountCode})` : ""}</dt>
                    <dd className="text-success">-{formatMoney(order.discountTotal, "DZD")}</dd>
                  </div>
                )}
                <div className="flex items-center justify-between gap-6 border-t border-line pt-2">
                  <dt className="font-bold text-chalk">Total</dt>
                  <dd className="text-lg font-bold text-mustard">{formatMoney(order.total, "DZD")}</dd>
                </div>
              </dl>
            </div>
          </section>

          {order.customerNote && (
            <section className="surface-card p-5">
              <div className="flex items-center gap-2">
                <StickyNote size={16} className="text-mustard" />
                <h2 className="display text-lg text-chalk">Note du client</h2>
              </div>
              <p className="mt-3 rounded border border-line bg-ink/40 p-3 text-sm text-chalk/85">{order.customerNote}</p>
            </section>
          )}
        </div>

        <aside className="space-y-4 xl:sticky xl:top-6 xl:self-start">
          <section className="surface-card p-5">
            <div className="mb-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Traitement</p>
              <h2 className="display text-lg text-chalk">Gérer la commande</h2>
            </div>
            <OrderActions key={`${order.id}-${order.status}-${order.paymentStatus}`} orderId={order.id} status={order.status} paymentStatus={order.paymentStatus} />
          </section>

          <section className="surface-card p-5">
            <div className="mb-4 flex items-center gap-2">
              <User size={16} className="text-mustard" />
              <h2 className="display text-lg text-chalk">Client</h2>
            </div>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Nom</dt>
                <dd className="mt-0.5 font-bold text-chalk">{order.customerName}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">E-mail</dt>
                <dd className="mt-0.5">
                  <a href={`mailto:${order.email}`} className="inline-flex items-center gap-1.5 break-all text-chalk hover:text-mustard">
                    <Mail size={13} className="shrink-0" /> {order.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Téléphone</dt>
                <dd className="mt-0.5">
                  <a href={`tel:${order.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 text-chalk hover:text-mustard">
                    <Phone size={13} /> {order.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          <section className="surface-card p-5">
            <div className="mb-4 flex items-center gap-2">
              <Truck size={16} className="text-mustard" />
              <h2 className="display text-lg text-chalk">Livraison</h2>
            </div>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Adresse</dt>
                <dd className="mt-0.5 flex items-start gap-2 text-chalk">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-muted" />
                  <span>{order.address}</span>
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Wilaya</dt>
                <dd className="mt-0.5 text-chalk">{order.wilaya || "Non précisée"}</dd>
              </div>
            </dl>
          </section>

          <section className="surface-card p-5">
            <div className="mb-4 flex items-center gap-2">
              <CreditCard size={16} className="text-mustard" />
              <h2 className="display text-lg text-chalk">Paiement</h2>
            </div>
            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Moyen</dt>
                <dd className="font-bold text-chalk">{PAYMENT_LABELS[order.paymentMethod] ?? order.paymentMethod}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Statut</dt>
                <dd className={cn("font-bold uppercase", ["PAID"].includes(order.paymentStatus) ? "text-success" : order.paymentStatus === "REFUNDED" ? "text-muted" : "text-danger")}>
                  {PAYMENT_STATUS_LABELS[order.paymentStatus] ?? order.paymentStatus}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">Total</dt>
                <dd className="font-bold text-mustard">{formatMoney(order.total, "DZD")}</dd>
              </div>
            </dl>
          </section>

          <section className="surface-card p-5">
            <div className="mb-3 flex items-center gap-2">
              <Clock size={16} className="text-mustard" />
              <h2 className="display text-lg text-chalk">Historique</h2>
            </div>
            <p className="text-xs text-muted">Créée le <span className="text-chalk">{formatDate(order.createdAt)}</span></p>
            <p className="mt-1 text-xs text-muted">Dernière mise à jour le <span className="text-chalk">{formatDateTime(order.updatedAt)}</span></p>
          </section>
        </aside>
      </div>
    </div>
  );
}
