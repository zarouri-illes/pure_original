"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, CreditCard, Filter, PackageSearch, RotateCcw, Search, ShoppingCart, TrendingUp, Truck } from "lucide-react";
import type { AdminOrder } from "@/lib/admin-data";
import { PAYMENT_LABELS, STATUS_LABELS } from "@/lib/constants";
import { cn, formatDate, formatMoney } from "@/lib/utils";

const PAYMENT_STATUS_LABELS: Record<string, string> = {
  PENDING: "En attente",
  PAID: "Payé",
  UNPAID: "Non payé",
  FAILED: "Échoué",
  REFUNDED: "Remboursé",
};

const ACTIVE_STATUSES = ["PENDING", "CONFIRMED", "PROCESSING", "READY"];
const SHIPPING_STATUSES = ["SHIPPED", "DELIVERED"];

function orderStatusClass(status: string) {
  if (status === "DELIVERED") return "border-green/40 bg-green/10 text-green";
  if (status === "CANCELLED" || status === "RETURNED") return "border-danger/40 bg-danger/10 text-danger";
  if (status === "SHIPPED" || status === "READY") return "border-chalk/30 bg-surface text-chalk";
  return "border-mustard/40 bg-mustard/10 text-mustard";
}

function paymentStatusClass(status: string) {
  if (status === "PAID") return "text-success";
  if (status === "REFUNDED") return "text-muted";
  return "text-danger";
}

export function OrdersTable({ orders }: { orders: AdminOrder[] }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");

  const stats = useMemo(() => {
    const active = orders.filter((order) => ACTIVE_STATUSES.includes(order.status)).length;
    const shipping = orders.filter((order) => SHIPPING_STATUSES.includes(order.status)).length;
    const revenue = orders
      .filter((order) => order.status !== "CANCELLED" && order.status !== "RETURNED")
      .reduce((sum, order) => sum + order.total, 0);
    const unpaid = orders.filter((order) => order.paymentStatus !== "PAID" && order.paymentStatus !== "REFUNDED" && order.status !== "CANCELLED").length;
    return { active, shipping, revenue, unpaid };
  }, [orders]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return orders.filter((order) => {
      if (query) {
        const searchable = [order.orderNumber, order.customerName, order.email, order.phone, order.wilaya, order.address].join(" ").toLowerCase();
        if (!searchable.includes(query)) return false;
      }
      if (statusFilter !== "all" && order.status !== statusFilter) return false;
      if (paymentFilter === "paid" && order.paymentStatus !== "PAID") return false;
      if (paymentFilter === "unpaid" && ["PAID", "REFUNDED"].includes(order.paymentStatus)) return false;
      if (paymentFilter === "refunded" && order.paymentStatus !== "REFUNDED") return false;
      return true;
    });
  }, [orders, search, statusFilter, paymentFilter]);

  const hasFilters = search.trim() !== "" || statusFilter !== "all" || paymentFilter !== "all";
  function resetFilters() {
    setSearch("");
    setStatusFilter("all");
    setPaymentFilter("all");
  }

  const statCards = [
    { label: "Commandes", value: orders.length, detail: `${stats.active} à traiter`, icon: ShoppingCart },
    { label: "En livraison / livrées", value: stats.shipping, detail: "expédiées ou reçues", icon: Truck },
    { label: "Chiffre d'affaires", value: formatMoney(stats.revenue, "DZD"), detail: "hors annulées et retours", icon: TrendingUp },
    { label: "Paiements à encaisser", value: stats.unpaid, detail: "commandes non payées", icon: CreditCard },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow text-sm uppercase tracking-[0.14em] text-muted">Ventes</p>
        <h1 className="display inline-block text-3xl underline-mark sm:text-4xl">Commandes</h1>
        <p className="mt-2 text-sm text-muted">Suivez les commandes clients, leur paiement et leur avancement jusqu&apos;à la livraison.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.label} className="surface-card p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted">{card.label}</p>
                <p className="mt-1 text-2xl font-bold text-chalk">{card.value}</p>
                <p className="mt-0.5 text-[11px] text-muted">{card.detail}</p>
              </div>
              <card.icon size={18} className="shrink-0 text-mustard" />
            </div>
          </div>
        ))}
      </div>

      <div className="surface-card space-y-3 p-4">
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_repeat(2,minmax(0,200px))]">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="search"
              placeholder="N° de commande, client, téléphone, wilaya…"
              className="w-full rounded border border-line bg-charcoal py-2.5 pl-10 pr-4 text-sm text-chalk focus:border-mustard focus:outline-none"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <div className="relative">
            <Filter size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <select
              aria-label="Filtrer par statut"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="w-full cursor-pointer appearance-none rounded border border-line bg-charcoal py-2.5 pl-9 pr-8 text-sm text-chalk focus:border-mustard focus:outline-none"
            >
              <option value="all">Tous les statuts</option>
              {Object.entries(STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
          <div className="relative">
            <Filter size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <select
              aria-label="Filtrer par paiement"
              value={paymentFilter}
              onChange={(event) => setPaymentFilter(event.target.value)}
              className="w-full cursor-pointer appearance-none rounded border border-line bg-charcoal py-2.5 pl-9 pr-8 text-sm text-chalk focus:border-mustard focus:outline-none"
            >
              <option value="all">Tous les paiements</option>
              <option value="paid">Payées</option>
              <option value="unpaid">À encaisser</option>
              <option value="refunded">Remboursées</option>
            </select>
          </div>
        </div>
        {hasFilters && (
          <button type="button" onClick={resetFilters} className="inline-flex items-center gap-1.5 text-xs font-bold text-mustard hover:underline">
            <RotateCcw size={13} /> Réinitialiser les filtres
          </button>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse border border-line text-left">
          <thead>
            <tr className="bg-charcoal">
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted">Commande</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted">Client</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted">Date</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted">Paiement</th>
              <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-muted">Total</th>
              <th className="px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-muted">Statut</th>
              <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-muted">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filtered.length ? (
              filtered.map((order) => (
                <tr key={order.id} className="transition-colors hover:bg-charcoal/40">
                  <td className="px-4 py-4">
                    <Link href={`/admin/orders/${order.id}`} className="text-sm font-bold text-chalk hover:text-mustard">
                      {order.orderNumber}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted">{order.itemCount} article(s) · {order.wilaya || "Wilaya non précisée"}</p>
                  </td>
                  <td className="px-4 py-4">
                    <p className="text-sm text-chalk">{order.customerName}</p>
                    <p className="text-xs text-muted">{order.email}</p>
                    <p className="text-xs text-muted">{order.phone}</p>
                  </td>
                  <td className="px-4 py-4 text-sm text-muted">{formatDate(order.createdAt)}</td>
                  <td className="px-4 py-4">
                    <p className="text-xs text-muted">{PAYMENT_LABELS[order.paymentMethod] ?? order.paymentMethod}</p>
                    <p className={cn("text-xs font-bold uppercase", paymentStatusClass(order.paymentStatus))}>
                      {PAYMENT_STATUS_LABELS[order.paymentStatus] ?? order.paymentStatus}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-right text-sm font-bold text-chalk">{formatMoney(order.total, "DZD")}</td>
                  <td className="px-4 py-4 text-center">
                    <span className={cn("inline-block rounded border px-2 py-1 text-[11px] font-bold uppercase", orderStatusClass(order.status))}>
                      {STATUS_LABELS[order.status] ?? order.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="inline-flex items-center gap-1 rounded border border-line px-3 py-1.5 text-xs font-bold text-chalk transition-colors hover:border-mustard hover:text-mustard"
                    >
                      Voir <ChevronRight size={13} />
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-4 py-14 text-center">
                  <PackageSearch size={34} className="mx-auto text-muted/60" />
                  <p className="mt-3 text-sm font-bold text-chalk">Aucune commande trouvée</p>
                  <p className="mt-1 text-xs text-muted">
                    {orders.length ? "Essayez de modifier les filtres." : "Les commandes passées par les clients apparaîtront ici."}
                  </p>
                  {hasFilters && (
                    <button type="button" onClick={resetFilters} className="btn-outline mt-4 text-xs">
                      <RotateCcw size={13} /> Réinitialiser
                    </button>
                  )}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="text-[11px] uppercase tracking-wider text-muted">Affichage de {filtered.length} sur {orders.length} commande(s)</p>
    </div>
  );
}
