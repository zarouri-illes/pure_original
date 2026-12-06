import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { AdminPageHeader, Panel, StatusBadge } from "@/components/admin/AdminUI";
import { formatDate, formatMoney } from "@/lib/utils";
import { CustomerNoteForm } from "@/components/admin/CustomerNoteForm";

export const dynamic = "force-dynamic";

export default async function AdminCustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const customer = await prisma.user.findUnique({
    where: { id },
    include: {
      orders: { orderBy: { createdAt: "desc" } },
      addresses: true,
      wishlist: { include: { product: { select: { name: true } } } },
      adminLogs: { orderBy: { createdAt: "desc" }, take: 10 },
    },
  });
  if (!customer || customer.role !== "CUSTOMER") notFound();

  return (
    <>
      <AdminPageHeader eyebrow="customer profile" title={customer.name.toUpperCase()} description={customer.email} />
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <Panel title="ORDERS"><p className="display text-3xl text-mustard">{customer.orders.length}</p></Panel>
        <Panel title="TOTAL SPEND"><p className="display text-3xl text-mustard">{formatMoney(customer.orders.reduce((sum, order) => sum + order.grandTotal, 0))}</p></Panel>
        <Panel title="SAVED PIECES"><p className="display text-3xl text-mustard">{customer.wishlist.length}</p></Panel>
      </div>
      <div className="grid gap-4 xl:grid-cols-[1fr_340px]">
        <Panel title="ORDER HISTORY">
          {customer.orders.length === 0 ? <p className="text-sm text-muted">No orders yet.</p> : (
            <div className="divide-y divide-line">
              {customer.orders.map((order) => (
                <a key={order.id} href={`/admin/orders/${order.id}`} className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs hover:text-mustard">
                  <span className="font-bold text-chalk">{order.orderNumber}</span>
                  <span className="text-muted">{formatDate(order.createdAt)}</span>
                  <StatusBadge value={order.orderStatus} />
                  <span className="font-semibold text-mustard">{formatMoney(order.grandTotal, order.currency)}</span>
                </a>
              ))}
            </div>
          )}
        </Panel>
        <div className="space-y-4">
          <Panel title="DETAILS">
            <dl className="space-y-3 text-xs">
              <div className="flex justify-between gap-3"><dt className="text-muted">Email</dt><dd className="text-right text-chalk">{customer.email}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted">Phone</dt><dd className="text-right text-chalk">{customer.phone ?? "—"}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted">Joined</dt><dd className="text-right text-chalk">{formatDate(customer.createdAt)}</dd></div>
            </dl>
            {customer.addresses.length > 0 && (
              <div className="mt-4 border-t border-line pt-4">
                <p className="field-label">Saved addresses</p>
                {customer.addresses.map((address) => (
                  <p key={address.id} className="mt-1 text-xs text-muted">{address.recipientName} · {address.addressLine}, {address.city}</p>
                ))}
              </div>
            )}
          </Panel>
          <Panel title="INTERNAL NOTES"><CustomerNoteForm userId={customer.id} /></Panel>
          <Panel title="ACTIVITY LOG">
            {customer.adminLogs.length === 0 ? <p className="text-xs text-muted">No recorded activity.</p> : (
              <ul className="space-y-2 text-[11px] text-muted">
                {customer.adminLogs.map((log) => <li key={log.id}>{log.action} · {formatDate(log.createdAt)}</li>)}
              </ul>
            )}
          </Panel>
        </div>
      </div>
    </>
  );
}
