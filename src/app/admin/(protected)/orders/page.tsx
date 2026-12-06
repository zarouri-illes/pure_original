import Link from "next/link";
import { prisma } from "@/lib/db";
import { AdminPageHeader, StatusBadge } from "@/components/admin/AdminUI";
import { formatDate, formatMoney } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "Orders" };

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim();
  const orders = await prisma.order.findMany({
    where: {
      ...(q ? { OR: [
        { orderNumber: { contains: q } },
        { customerName: { contains: q } },
        { customerEmail: { contains: q } },
      ] } : {}),
      ...(params.status ? { orderStatus: params.status } : {}),
    },
    include: { _count: { select: { items: true } } },
    orderBy: params.sort === "oldest" ? { createdAt: "asc" } : params.sort === "value" ? { grandTotal: "desc" } : { createdAt: "desc" },
  });

  return (
    <>
      <AdminPageHeader eyebrow="fulfilment" title="ORDERS" description={`${orders.length} orders in this view. Every order is linked to real stock and customer records.`} />
      <form method="get" className="mb-5 flex flex-wrap gap-2">
        <input name="q" defaultValue={q ?? ""} placeholder="Order no, name, email…" className="field max-w-xs py-2 text-xs" />
        <select name="status" defaultValue={params.status ?? ""} className="field max-w-[180px] py-2 text-xs">
          <option value="">All statuses</option>
          {["PENDING", "CONFIRMED", "PROCESSING", "READY", "SHIPPED", "DELIVERED", "CANCELLED", "RETURNED"].map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
        <select name="sort" defaultValue={params.sort ?? "newest"} className="field max-w-[160px] py-2 text-xs">
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="value">Highest value</option>
        </select>
        <button className="btn-outline btn-sm">FILTER</button>
        <Link href="/admin/orders" className="btn-outline btn-sm">CLEAR</Link>
        <Link href="/admin/orders/export" prefetch={false} className="btn-outline btn-sm">EXPORT CSV</Link>
      </form>

      <div className="surface-card overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-xs">
          <thead className="border-b border-line text-[10px] uppercase tracking-wider text-muted">
            <tr><th className="px-4 py-3">Order</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Customer</th><th className="px-4 py-3">Items</th><th className="px-4 py-3">Total</th><th className="px-4 py-3">Payment</th><th className="px-4 py-3">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-surface/50">
                <td className="px-4 py-3"><Link href={`/admin/orders/${order.id}`} className="font-bold text-chalk hover:text-mustard">{order.orderNumber}</Link></td>
                <td className="px-4 py-3 text-muted">{formatDate(order.createdAt)}</td>
                <td className="px-4 py-3"><p className="text-chalk">{order.customerName}</p><p className="text-[10px] text-muted">{order.customerEmail}</p></td>
                <td className="px-4 py-3 text-muted">{order._count.items}</td>
                <td className="px-4 py-3 font-semibold text-mustard">{formatMoney(order.grandTotal, order.currency)}</td>
                <td className="px-4 py-3"><StatusBadge value={order.paymentStatus} /><span className="mt-1 block text-[10px] text-muted">{order.paymentMethod}</span></td>
                <td className="px-4 py-3"><StatusBadge value={order.orderStatus} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && <p className="p-10 text-center text-sm text-muted">No orders match your filters.</p>}
      </div>
    </>
  );
}
