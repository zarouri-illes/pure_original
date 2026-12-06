import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, Package, Mail, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/db";
import { formatMoney, formatDateTime } from "@/lib/utils";
import { STATUS_LABELS, PAYMENT_LABELS } from "@/lib/constants";
import { StampMark } from "@/components/brand/Marks";

export const dynamic = "force-dynamic";
export const metadata = { title: "Order confirmed" };

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order: orderNumber } = await searchParams;
  if (!orderNumber) notFound();
  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: { items: true },
  });
  if (!order) notFound();

  return (
    <div className="site-container max-w-4xl pb-16 pt-10">
      <div className="relative border-2 border-mustard bg-charcoal p-8 text-center sm:p-12">
        <div className="pointer-events-none absolute inset-0 bg-grain opacity-20" />
        <div className="relative">
          <div className="mx-auto flex h-16 w-16 items-center justify-center border-2 border-mustard text-mustard"><Check size={32} /></div>
          <p className="eyebrow mt-6 text-xl">order locked in</p>
          <h1 className="display mt-2 text-4xl sm:text-6xl">THANK YOU.</h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted">
            Your order <strong className="text-chalk">{order.orderNumber}</strong> has been received. We&apos;ll get it on the rack and on its way.
          </p>
          <div className="mt-4 flex justify-center"><StampMark label="CONFIRMED" className="border-success text-success" /></div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="surface-card p-6">
          <h2 className="display text-xl">ORDER DETAILS</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <Row label="Order number" value={order.orderNumber} />
            <Row label="Placed" value={formatDateTime(order.createdAt)} />
            <Row label="Status" value={STATUS_LABELS[order.orderStatus] ?? order.orderStatus} />
            <Row label="Payment method" value={PAYMENT_LABELS[order.paymentMethod] ?? order.paymentMethod} />
            <Row label="Payment status" value={order.paymentStatus} />
          </dl>
        </div>
        <div className="surface-card p-6">
          <h2 className="display text-xl">DELIVERING TO</h2>
          <div className="mt-5 space-y-1 text-sm">
            <p className="font-semibold text-chalk">{order.customerName}</p>
            <p className="text-muted">{order.shippingAddress}</p>
            <p className="text-muted">{order.customerPhone}</p>
            <p className="text-muted">{order.customerEmail}</p>
          </div>
          <div className="mt-5 flex items-start gap-2 border-t border-line pt-4 text-xs text-muted">
            <Mail size={16} className="mt-0.5 shrink-0 text-mustard" />
            Order confirmation email will be sent once an email service is connected. Keep this page as your receipt.
          </div>
        </div>
      </div>

      <div className="surface-card mt-6 p-6">
        <h2 className="display text-xl">YOUR PIECES</h2>
        <div className="mt-5 divide-y divide-line">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center gap-4 py-4">
              <div className="relative h-16 w-14 shrink-0 bg-[#e8e6e1]">
                {item.productImageSnapshot && <Image src={item.productImageSnapshot} alt={item.productNameSnapshot} fill sizes="56px" className="object-cover" />}
              </div>
              <div className="min-w-0 flex-1">
                <Link href={`/product/${item.productId}`} className="truncate text-sm font-semibold text-chalk hover:text-mustard">{item.productNameSnapshot}</Link>
                <p className="text-xs text-muted">{item.variantNameSnapshot ? `Size ${item.variantNameSnapshot} · ` : ""}Qty {item.quantity}</p>
              </div>
              <p className="text-sm font-bold text-mustard">{formatMoney(item.lineTotal, order.currency)}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
          <div className="flex justify-between text-muted"><span>Subtotal</span><span>{formatMoney(order.subtotal, order.currency)}</span></div>
          <div className="flex justify-between text-muted"><span>Shipping</span><span>{formatMoney(order.shippingCost, order.currency)}</span></div>
          {order.discountTotal > 0 && <div className="flex justify-between text-success"><span>Discount ({order.discountCode})</span><span>-{formatMoney(order.discountTotal, order.currency)}</span></div>}
          <div className="flex justify-between pt-2 text-base font-bold text-chalk"><span>Total paid</span><span className="text-mustard">{formatMoney(order.grandTotal, order.currency)}</span></div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/shop" className="btn-primary"><Package size={16} /> KEEP SHOPPING <ArrowRight size={16} /></Link>
        <Link href="/account/orders" className="btn-outline">MY ORDERS</Link>
        <Link href="/contact" className="btn-outline">NEED HELP?</Link>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-line pb-2">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-medium capitalize text-chalk">{value}</dd>
    </div>
  );
}
