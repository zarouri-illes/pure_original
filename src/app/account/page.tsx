import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { AccountNav } from "@/components/store/AccountNav";
import { Breadcrumbs } from "@/components/store/SectionHeading";
import { ProfileForm } from "@/components/store/ProfileForm";
import { formatDate, formatMoney } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "My account" };

export default async function AccountPage() {
  const session = await requireUser();
  const [user, orders, wishlistCount] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.userId } }),
    prisma.order.findMany({ where: { userId: session.userId }, orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.wishlistItem.count({ where: { userId: session.userId } }),
  ]);
  if (!user) return null;

  return (
    <div className="site-container pb-12">
      <Breadcrumbs items={[{ label: "My account" }]} />
      <h1 className="display mb-8 text-5xl underline-mark inline-block sm:text-7xl">MY ACCOUNT</h1>
      <div className="flex flex-col gap-8 lg:flex-row">
        <AccountNav active="profile" name={user.name} />
        <div className="min-w-0 flex-1 space-y-8">
          <div className="grid gap-3 sm:grid-cols-3">
            <Stat label="Orders" value={String(orders.length)} />
            <Stat label="Saved pieces" value={String(wishlistCount)} />
            <Stat label="Total spend" value={formatMoney(orders.reduce((sum, order) => sum + order.grandTotal, 0), user.role === "CUSTOMER" ? "TND" : "TND")} />
          </div>
          <ProfileForm user={{ name: user.name, email: user.email, phone: user.phone ?? "" }} />
          <div className="surface-card p-6">
            <div className="flex items-center justify-between">
              <h2 className="display text-xl">RECENT ORDERS</h2>
              <Link href="/account/orders" className="text-xs text-mustard hover:underline">VIEW ALL</Link>
            </div>
            {orders.length === 0 ? (
              <p className="mt-4 text-sm text-muted">No orders yet. <a href="/shop" className="text-mustard hover:underline">Find something good.</a></p>
            ) : (
              <div className="mt-4 divide-y divide-line">
                {orders.map((order) => (
                  <a key={order.id} href={`/account/orders/${order.id}`} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm hover:text-mustard">
                    <span className="font-semibold">{order.orderNumber}</span>
                    <span className="text-xs text-muted">{formatDate(order.createdAt)}</span>
                    <span className="text-xs uppercase tracking-wider text-chalk">{order.orderStatus}</span>
                    <span className="font-bold text-mustard">{formatMoney(order.grandTotal, order.currency)}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="surface-card p-5">
      <p className="text-[10px] uppercase tracking-widest text-muted">{label}</p>
      <p className="display mt-2 text-2xl text-mustard">{value}</p>
    </div>
  );
}
