import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { AccountNav } from "@/components/store/AccountNav";
import { Breadcrumbs, EmptyState } from "@/components/store/SectionHeading";
import { formatDate, formatMoney } from "@/lib/utils";
import { STATUS_LABELS } from "@/lib/constants";

export const dynamic = "force-dynamic";
export const metadata = { title: "Order history" };

export default async function OrdersPage() {
  const session = await requireUser();
  const [user, orders] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.userId } }),
    prisma.order.findMany({
      where: { userId: session.userId },
      orderBy: { createdAt: "desc" },
      include: { _count: { select: { items: true } } },
    }),
  ]);

  return (
    <div className="site-container pb-12">
      <Breadcrumbs items={[{ label: "My account", href: "/account" }, { label: "Orders" }]} />
      <h1 className="display mb-8 text-5xl underline-mark inline-block sm:text-7xl">MY ORDERS</h1>
      <div className="flex flex-col gap-8 lg:flex-row">
        <AccountNav active="orders" name={user?.name ?? session.name} />
        <div className="min-w-0 flex-1">
          {orders.length === 0 ? (
            <EmptyState title="NO ORDERS YET" text="When you find something worth keeping, your orders will show up here." actionHref="/shop" actionLabel="START SHOPPING" />
          ) : (
            <div className="space-y-3">
              {orders.map((order) => (
                <Link key={order.id} href={`/account/orders/${order.id}`} className="surface-card flex flex-wrap items-center gap-4 p-5 transition-colors hover:border-mustard">
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-chalk">{order.orderNumber}</p>
                    <p className="mt-1 text-xs text-muted">{formatDate(order.createdAt)} · {order._count.items} {order._count.items === 1 ? "piece" : "pieces"}</p>
                  </div>
                  <span className="chip">{STATUS_LABELS[order.orderStatus] ?? order.orderStatus}</span>
                  <p className="font-bold text-mustard">{formatMoney(order.grandTotal, order.currency)}</p>
                  <span className="text-xs uppercase tracking-wider text-muted">VIEW →</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
