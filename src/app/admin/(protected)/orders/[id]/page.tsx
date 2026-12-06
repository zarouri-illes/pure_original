import { notFound } from "next/navigation";
import Image from "next/image";
import { prisma } from "@/lib/db";
import { AdminPageHeader, Panel, StatusBadge } from "@/components/admin/AdminUI";
import { formatDateTime, formatMoney } from "@/lib/utils";
import { STATUS_LABELS, PAYMENT_LABELS } from "@/lib/constants";
import { OrderStatusForm, OrderNoteForm, CancelOrderButton, PrintButton } from "@/components/admin/OrderStatusForm";
import { updatePaymentStatusAction } from "@/app/actions/admin";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: true,
      statusHistory: { orderBy: { createdAt: "asc" } },
    },
  });
  if (!order) notFound();

  return (
    <>
      <AdminPageHeader
        eyebrow="order detail"
        title={order.orderNumber}
        description={`Placed ${formatDateTime(order.createdAt)} · ${STATUS_LABELS[order.orderStatus] ?? order.orderStatus}`}
        action={
          <div className="flex flex-wrap gap-2">
            <PrintButton />
            {!["CANCELLED", "DELIVERED", "RETURNED"].includes(order.orderStatus) && <CancelOrderButton orderId={order.id} />}
          </div>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <Panel title="ORDERED PIECES" subtitle="Snapshots are preserved even if a product changes later">
            <div className="divide-y divide-line">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 py-4 first:pt-0">
                  <div className="relative h-16 w-14 shrink-0 bg-[#e8e6e1]">
                    {item.productImageSnapshot && <Image src={item.productImageSnapshot} alt={item.productNameSnapshot} fill sizes="56px" className="object-cover" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-chalk">{item.productNameSnapshot}</p>
                    <p className="text-xs text-muted">{item.variantNameSnapshot ? `Size ${item.variantNameSnapshot} · ` : ""}Qty {item.quantity} · {formatMoney(item.unitPrice, order.currency)} each</p>
                  </div>
                  <p className="text-sm font-bold text-mustard">{formatMoney(item.lineTotal, order.currency)}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
              <div className="flex justify-between text-muted"><span>Subtotal</span><span>{formatMoney(order.subtotal, order.currency)}</span></div>
              <div className="flex justify-between text-muted"><span>Shipping</span><span>{formatMoney(order.shippingCost, order.currency)}</span></div>
              <div className="flex justify-between text-muted"><span>Discount {order.discountCode ? `(${order.discountCode})` : ""}</span><span>-{formatMoney(order.discountTotal, order.currency)}</span></div>
              <div className="flex justify-between pt-2 text-base font-bold"><span>Grand total</span><span className="text-mustard">{formatMoney(order.grandTotal, order.currency)}</span></div>
            </div>
          </Panel>

          <Panel title="STATUS HISTORY" subtitle="Every change is recorded">
            {order.statusHistory.length === 0 ? <p className="text-sm text-muted">No history.</p> : (
              <ol className="space-y-4">
                {order.statusHistory.map((event) => (
                  <li key={event.id} className="flex gap-3 border-l-2 border-line pl-4">
                    <div className="-ml-[21px] mt-1 h-2.5 w-2.5 rotate-45 bg-mustard" />
                    <div>
                      <p className="text-sm font-semibold text-chalk">{STATUS_LABELS[event.toStatus] ?? event.toStatus}</p>
                      <p className="text-[11px] text-muted">{formatDateTime(event.createdAt)}{event.note ? ` · ${event.note}` : ""}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </Panel>
        </div>

        <div className="space-y-4">
          <Panel title="CUSTOMER">
            <p className="text-sm font-semibold text-chalk">{order.customerName}</p>
            <p className="mt-1 text-xs text-muted">{order.customerEmail}</p>
            <p className="text-xs text-muted">{order.customerPhone}</p>
            <div className="mt-4 border-t border-line pt-4">
              <p className="field-label">Delivery address</p>
              <p className="text-xs leading-relaxed text-chalk">{order.shippingAddress}</p>
            </div>
            {order.customerNote && (
              <div className="mt-4 border-t border-line pt-4"><p className="field-label">Customer note</p><p className="text-xs text-muted">{order.customerNote}</p></div>
            )}
            {order.userId && <a href={`/admin/customers/${order.userId}`} className="mt-4 inline-block text-[11px] font-bold uppercase tracking-wider text-mustard hover:underline">VIEW CUSTOMER →</a>}
          </Panel>

          <Panel title="FULFILMENT">
            <OrderStatusForm orderId={order.id} current={order.orderStatus} />
          </Panel>

          <Panel title="PAYMENT">
            <div className="mb-4 flex items-center justify-between text-xs">
              <span className="text-muted">Method</span>
              <span className="text-chalk">{PAYMENT_LABELS[order.paymentMethod] ?? order.paymentMethod}</span>
            </div>
            <div className="mb-4 flex items-center justify-between text-xs">
              <span className="text-muted">Status</span>
              <StatusBadge value={order.paymentStatus} />
            </div>
            <form action={updatePaymentStatusAction.bind(null, order.id, order.paymentStatus === "PAID" ? "PENDING" : "PAID")} className="border-t border-line pt-4">
              <button className="btn-outline btn-sm w-full">MARK AS {order.paymentStatus === "PAID" ? "PENDING" : "PAID"}</button>
            </form>
          </Panel>

          <Panel title="INTERNAL NOTES" subtitle="Never shown to customers">
            <OrderNoteForm orderId={order.id} note={order.internalNote} />
          </Panel>
        </div>
      </div>
    </>
  );
}
