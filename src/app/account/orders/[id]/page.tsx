import { notFound } from "next/navigation";
import Image from "next/image";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { AccountNav } from "@/components/store/AccountNav";
import { Breadcrumbs } from "@/components/store/SectionHeading";
import { formatDateTime, formatMoney } from "@/lib/utils";
import { STATUS_LABELS, PAYMENT_LABELS } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await requireUser();
  const [order, user] = await Promise.all([
    prisma.order.findUnique({
      where: { id },
      include: { items: true, statusHistory: { orderBy: { createdAt: "asc" } } },
    }),
    prisma.user.findUnique({ where: { id: session.userId } }),
  ]);
  if (!order || order.userId !== session.userId) notFound();

  return (
    <div className="site-container pb-12">
      <Breadcrumbs items={[{ label: "My account", href: "/account" }, { label: "Orders", href: "/account/orders" }, { label: order.orderNumber }]} />
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">order detail</p>
          <h1 className="display mt-2 text-4xl sm:text-6xl">{order.orderNumber}</h1>
        </div>
        <span className="chip chip-active">{STATUS_LABELS[order.orderStatus] ?? order.orderStatus}</span>
      </div>
      <div className="flex flex-col gap-8 lg:flex-row">
        <AccountNav active="orders" name={user?.name ?? session.name} />
        <div className="min-w-0 flex-1 space-y-6">
          <div className="surface-card p-6">
            <h2 className="display text-xl">PIECES IN THIS ORDER</h2>
            <div className="mt-4 divide-y divide-line">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 py-4">
                  <div className="relative h-20 w-16 shrink-0 bg-[#e8e6e1]">
                    {item.productImageSnapshot && <Image src={item.productImageSnapshot} alt={item.productNameSnapshot} fill sizes="64px" className="object-cover" />}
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
              {order.discountTotal > 0 && <div className="flex justify-between text-success"><span>Discount</span><span>-{formatMoney(order.discountTotal, order.currency)}</span></div>}
              <div className="flex justify-between pt-2 text-base font-bold"><span>Total</span><span className="text-mustard">{formatMoney(order.grandTotal, order.currency)}</span></div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="surface-card p-6">
              <h2 className="display text-xl">DELIVERY</h2>
              <p className="mt-4 text-sm text-muted">{order.shippingAddress}</p>
              <p className="mt-2 text-sm text-chalk">{order.customerPhone}</p>
              <p className="text-sm text-muted">{order.paymentMethod === "COD" ? "Cash on delivery" : PAYMENT_LABELS[order.paymentMethod] ?? order.paymentMethod}</p>
            </div>
            <div className="surface-card p-6">
              <h2 className="display text-xl">STATUS</h2>
              <ol className="mt-4 space-y-3">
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
