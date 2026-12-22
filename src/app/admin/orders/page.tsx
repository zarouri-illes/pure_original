import { mockOrders } from "@/lib/mock-data";
import { formatMoney, formatDate } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  DELIVERED: "border-success text-success bg-success/10",
  PENDING: "border-mustard text-mustard bg-mustard/10",
  SHIPPED: "border-chalk text-chalk bg-chalk/10",
  CANCELLED: "border-danger text-danger bg-danger/10",
};

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow text-sm uppercase tracking-[0.14em] text-muted">Ventes</p>
        <h1 className="display text-3xl underline-mark inline-block sm:text-4xl">Commandes</h1>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse border border-line text-left">
          <thead>
            <tr className="bg-charcoal">
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted">Commande</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted">Client</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted">Date</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted">Paiement</th>
              <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-muted">Total</th>
              <th className="px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-muted">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {mockOrders.map((order) => (
              <tr key={order.id} className="transition-colors hover:bg-charcoal/40">
                <td className="px-4 py-4">
                  <p className="text-sm font-bold text-chalk">{order.orderNumber}</p>
                  <p className="text-xs text-muted">{order.wilaya}</p>
                </td>
                <td className="px-4 py-4">
                  <p className="text-sm text-chalk">{order.customerName}</p>
                  <p className="text-xs text-muted">{order.email}</p>
                </td>
                <td className="px-4 py-4 text-sm text-muted">{formatDate(order.createdAt)}</td>
                <td className="px-4 py-4">
                  <span className="text-xs font-bold uppercase text-muted">{order.paymentMethod}</span>
                  <span className={`ml-2 text-xs font-bold uppercase ${order.paymentStatus === "PAID" ? "text-success" : "text-danger"}`}>
                    {order.paymentStatus}
                  </span>
                </td>
                <td className="px-4 py-4 text-right text-sm font-bold text-chalk">{formatMoney(order.total, "DZD")}</td>
                <td className="px-4 py-4 text-center">
                  <span className={`rounded border px-2 py-1 text-xs font-bold uppercase ${statusStyles[order.status] ?? "border-line text-muted"}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs uppercase tracking-wider text-muted">
Démo frontend uniquement — aucun backend connecté pour l&apos;instant.
      </p>
    </div>
  );
}
