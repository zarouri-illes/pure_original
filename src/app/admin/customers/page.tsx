import { getAdminMessages, getAdminOrders } from "@/lib/admin-data";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminCustomersPage() {
  const [orders, messages] = await Promise.all([getAdminOrders(), getAdminMessages()]);
  const customers = Array.from(
    new Map(
      orders.map((order) => [
        order.email,
        { name: order.customerName, email: order.email, phone: order.phone, wilaya: order.wilaya },
      ]),
    ).values(),
  );

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow text-sm uppercase tracking-[0.14em] text-muted">Clients</p>
        <h1 className="display text-3xl underline-mark inline-block sm:text-4xl">Clients</h1>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse border border-line text-left">
          <thead>
            <tr className="bg-charcoal">
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted">Nom</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted">E-mail</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted">Téléphone</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted">Wilaya</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {customers.map((customer) => (
              <tr key={customer.email} className="transition-colors hover:bg-charcoal/40">
                <td className="px-4 py-4 text-sm font-bold text-chalk">{customer.name}</td>
                <td className="px-4 py-4 text-sm text-muted">{customer.email}</td>
                <td className="px-4 py-4 text-sm text-muted">{customer.phone}</td>
                <td className="px-4 py-4 text-sm text-muted">{customer.wilaya}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div id="messages" className="surface-card p-6">
        <h2 className="display text-lg text-chalk">Messages</h2>
        <p className="mt-1 text-xs uppercase tracking-wider text-muted">Messages du formulaire de contact</p>
        <div className="mt-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="border-b border-line pb-4 last:border-0 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-chalk">{message.name}</p>
                <span className="text-xs text-muted">{formatDate(message.createdAt)}</span>
              </div>
              <p className="text-xs text-muted">{message.email} · {message.phone}</p>
              <p className="mt-2 text-sm text-chalk/80">{message.message}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
