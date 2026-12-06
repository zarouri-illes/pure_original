import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatMoney, formatDate } from "@/lib/utils";
import { STATUS_LABELS } from "@/lib/constants";
import { AdminPageHeader, StatCard, Panel, BarList, EmptyPanel, StatusBadge } from "@/components/admin/AdminUI";
import { CrownMark } from "@/components/brand/Marks";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard" };

export default async function AdminDashboard({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string }>;
}) {
  const query = await searchParams;
  const to = query.to ? new Date(`${query.to}T23:59:59`) : new Date();
  const from = query.from ? new Date(`${query.from}T00:00:00`) : new Date(Date.now() - 30 * 86400000);
  const range = { gte: from, lte: to };

  const [orders, products, allProducts, pendingCount] = await Promise.all([
    prisma.order.findMany({
      where: { createdAt: range },
      include: { items: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.product.findMany({
      where: { status: "PUBLISHED" },
      select: { stockQuantity: true, sizeMode: true, lowStockThreshold: true, variants: { select: { stockQuantity: true } } },
    }),
    prisma.product.findMany({ where: { status: "PUBLISHED" }, select: { id: true, categoryId: true } }),
    prisma.order.count({ where: { orderStatus: "PENDING" } }),
  ]);

  const counted = orders.filter((order) => !["CANCELLED", "RETURNED"].includes(order.orderStatus));
  const revenue = counted.reduce((sum, order) => sum + order.grandTotal, 0);
  const discounts = counted.reduce((sum, order) => sum + order.discountTotal, 0);
  const shipping = counted.reduce((sum, order) => sum + order.shippingCost, 0);
  const subtotal = counted.reduce((sum, order) => sum + order.subtotal, 0);

  const stockOf = (product: (typeof products)[number]) =>
    product.sizeMode === "MULTIPLE" ? product.variants.reduce((sum, variant) => sum + variant.stockQuantity, 0) : product.stockQuantity;
  const lowStock = products.filter((product) => {
    const stock = stockOf(product);
    return stock > 0 && stock <= product.lowStockThreshold;
  }).length;
  const outOfStock = products.filter((product) => stockOf(product) <= 0).length;

  const days = Array.from({ length: 14 }, (_, index) => {
    const day = new Date(to);
    day.setDate(day.getDate() - (13 - index));
    return day.toISOString().slice(0, 10);
  });
  const revenueByDay = days.map((day) => ({
    label: day.slice(5),
    value: counted.filter((order) => order.createdAt.toISOString().slice(0, 10) === day).reduce((sum, order) => sum + order.grandTotal, 0),
  }));
  const ordersByDay = days.map((day) => ({
    label: day.slice(5),
    value: orders.filter((order) => order.createdAt.toISOString().slice(0, 10) === day).length,
  }));

  const sellerMap = new Map<string, number>();
  for (const order of counted) {
    for (const item of order.items) sellerMap.set(item.productNameSnapshot, (sellerMap.get(item.productNameSnapshot) ?? 0) + item.quantity);
  }
  const bestSellers = Array.from(sellerMap, ([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value).slice(0, 5);

  const statusMap = new Map<string, number>();
  for (const order of orders) statusMap.set(order.orderStatus, (statusMap.get(order.orderStatus) ?? 0) + 1);
  const statusData = Array.from(statusMap, ([label, value]) => ({ label: STATUS_LABELS[label] ?? label, value }));

  const categoryIds = new Map(allProducts.map((product) => [product.id, product.categoryId]));
  const categoryMap = new Map<string, number>();
  for (const order of counted) {
    for (const item of order.items) {
      const categoryId = item.productId ? categoryIds.get(item.productId) : null;
      const key = categoryId ?? "Uncategorised";
      categoryMap.set(key, (categoryMap.get(key) ?? 0) + item.lineTotal);
    }
  }
  const categoryNames = await prisma.category.findMany({ select: { id: true, name: true } });
  const categoryLookup = new Map(categoryNames.map((category) => [category.id, category.name]));
  const categorySales = Array.from(categoryMap, ([key, value]) => ({ label: categoryLookup.get(key) ?? key, value })).sort((a, b) => b.value - a.value).slice(0, 5);

  const defaultFrom = from.toISOString().slice(0, 10);
  const defaultTo = to.toISOString().slice(0, 10);

  return (
    <>
      <AdminPageHeader
        eyebrow="the numbers"
        title="DASHBOARD"
        description="A live view of the store, pulled straight from real orders and stock."
        action={
          <form method="get" className="flex flex-wrap items-end gap-2">
            <div>
              <label className="field-label mb-1" htmlFor="from">From</label>
              <input id="from" name="from" type="date" defaultValue={defaultFrom} className="field py-2 text-xs" />
            </div>
            <div>
              <label className="field-label mb-1" htmlFor="to">To</label>
              <input id="to" name="to" type="date" defaultValue={defaultTo} className="field py-2 text-xs" />
            </div>
            <button className="btn-primary btn-sm py-2.5">APPLY</button>
          </form>
        }
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Net revenue" value={formatMoney(revenue)} hint={`${counted.length} orders in range`} tone="yellow" />
        <StatCard label="Average order" value={formatMoney(counted.length ? Math.round(revenue / counted.length) : 0)} hint="Per confirmed order" />
        <StatCard label="Orders" value={String(orders.length)} hint={`${pendingCount} pending right now`} />
        <StatCard label="Published pieces" value={String(products.length)} hint={`${lowStock} low · ${outOfStock} out of stock`} tone={outOfStock > 0 ? "danger" : "default"} />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Panel title="REVENUE OVER TIME" subtitle="Last 14 days · net" className="xl:col-span-2">
          {counted.length > 0 ? <BarList items={revenueByDay} formatter={(value) => formatMoney(value)} /> : <EmptyPanel text="No sales in this period yet." />}
        </Panel>
        <Panel title="ORDER STATUS" subtitle="All orders in range">
          {statusData.length ? <BarList items={statusData} /> : <EmptyPanel text="No orders yet." />}
        </Panel>
        <Panel title="ORDERS OVER TIME" subtitle="Last 14 days" className="xl:col-span-2">
          {orders.length ? <BarList items={ordersByDay} /> : <EmptyPanel text="No orders in this period." />}
        </Panel>
        <Panel title="BEST SELLERS" subtitle="By units sold">
          {bestSellers.length ? <BarList items={bestSellers} /> : <EmptyPanel text="No sales data yet." />}
        </Panel>
        <Panel title="SALES BY CATEGORY" subtitle="Net value" className="xl:col-span-2">
          {categorySales.length ? <BarList items={categorySales} formatter={(value) => formatMoney(value)} /> : <EmptyPanel text="No category data yet." />}
        </Panel>
        <Panel title="MONEY BREAKDOWN" subtitle="Selected period">
          <dl className="space-y-3 text-sm">
            <MoneyRow label="Gross sales" value={subtotal} />
            <MoneyRow label="Shipping collected" value={shipping} />
            <MoneyRow label="Discounts" value={-discounts} />
            <div className="flex justify-between border-t border-line pt-3 text-base font-bold">
              <dt>Net revenue</dt><dd className="text-mustard">{formatMoney(revenue)}</dd>
            </div>
          </dl>
        </Panel>
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-[1fr_340px]">
        <Panel
          title="RECENT ORDERS"
          subtitle="Latest activity across the store"
          action={<Link href="/admin/orders" className="text-[10px] font-bold uppercase tracking-wider text-mustard hover:underline">VIEW ALL</Link>}
        >
          {orders.length === 0 ? (
            <EmptyPanel text="No orders in this period." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-line text-[10px] uppercase tracking-wider text-muted">
                  <tr><th className="pb-3">Order</th><th className="pb-3">Customer</th><th className="pb-3">Date</th><th className="pb-3">Total</th><th className="pb-3">Status</th></tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {orders.slice(0, 8).map((order) => (
                    <tr key={order.id} className="hover:bg-surface/50">
                      <td className="py-3"><Link href={`/admin/orders/${order.id}`} className="font-bold text-chalk hover:text-mustard">{order.orderNumber}</Link></td>
                      <td className="py-3 text-muted">{order.customerName}</td>
                      <td className="py-3 text-muted">{formatDate(order.createdAt)}</td>
                      <td className="py-3 font-semibold text-chalk">{formatMoney(order.grandTotal, order.currency)}</td>
                      <td className="py-3"><StatusBadge value={order.orderStatus} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        <div className="space-y-4">
          <Panel title="QUICK ACTIONS" subtitle="Where to next">
            <div className="grid gap-2">
              <Link href="/admin/products/new" className="btn-primary w-full justify-start">+ ADD PRODUCT</Link>
              <Link href="/admin/orders" className="btn-outline w-full justify-start">VIEW ORDERS</Link>
              <Link href="/admin/inventory" className="btn-outline w-full justify-start">MANAGE STOCK</Link>
            </div>
          </Panel>
          <Panel title="NEEDS ATTENTION" subtitle={`${lowStock} low · ${outOfStock} out of stock · ${pendingCount} pending`}>
            {lowStock + outOfStock === 0 && pendingCount === 0 ? (
              <EmptyPanel text="Everything looks good right now." />
            ) : (
              <Link href="/admin/inventory?filter=low" className="flex items-center gap-3 border border-mustard/30 bg-mustard/5 p-3 text-xs text-mustard hover:bg-mustard/10">
                <CrownMark className="h-6 w-8" /> Review inventory alerts →
              </Link>
            )}
          </Panel>
        </div>
      </div>
    </>
  );
}

function MoneyRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between text-muted">
      <dt>{label}</dt>
      <dd className={value < 0 ? "text-danger" : "text-chalk"}>{formatMoney(Math.abs(value))}</dd>
    </div>
  );
}
