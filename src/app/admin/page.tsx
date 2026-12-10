import Link from "next/link";
import { getProducts, mockProducts } from "@/lib/products";
import { getStoreSettings } from "@/lib/settings";
import { formatMoney, formatDate, cn } from "@/lib/utils";
import { BarChart3, Package, ShoppingCart, Users, TrendingUp, Clock } from "lucide-react";
import Image from "next/image";

const statCards = [
  { title: "Total Products", value: "15", icon: Package, color: "text-mustard" },
  { title: "Total Orders", value: "2", icon: ShoppingCart, color: "text-chalk" },
  { title: "Customers", value: "2", icon: Users, color: "text-mustard" },
  { title: "Revenue", value: "19 800 DA", icon: TrendingUp, color: "text-chalk" },
];

export default async function AdminDashboardPage() {
  const [products, settings] = await Promise.all([getProducts({ perPage: 5 }), getStoreSettings()]);
  const recentOrders = [
    { id: "o1", number: "PO-20261206-0001", customer: "Demo Customer", total: 12900, status: "DELIVERED", date: "2026-12-01T10:00:00Z" },
    { id: "o2", number: "PO-20261206-0002", customer: "Walk-in Client", total: 6900, status: "PENDING", date: "2026-12-05T10:00:00Z" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="eyebrow text-sm uppercase tracking-[0.14em] text-muted">Dashboard</p>
          <h1 className="display text-3xl sm:text-4xl underline-mark inline-block">Store overview</h1>
        </div>
        <Link href="/admin/products/new" className="btn-primary text-sm px-4 py-2.5">
          ADD PRODUCT
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.title} className="surface-card p-5 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 h-12 w-12 bg-mustard/10 rounded-full blur-sm" />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted">{card.title}</p>
                <p className="mt-1 text-2xl font-bold text-chalk">{card.value}</p>
              </div>
              <card.icon size={20} className={cn("text-chalk/20", card.color)} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        <div className="surface-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted">Recent products</p>
              <h2 className="text-lg font-bold text-chalk">Newest arrivals</h2>
            </div>
            <Link href="/admin/products" className="text-xs font-bold uppercase text-mustard hover:underline">VIEW ALL</Link>
          </div>
          <div className="space-y-4">
            {products.products.map((p) => (
              <div key={p.id} className="flex items-center gap-4 border-b border-line pb-4 last:border-0 last:pb-0">
                <div className="relative h-12 w-12 shrink-0 rounded overflow-hidden border border-line">
                  <Image src={p.images[0]?.imageUrl ?? "/images/products/tees-folded.jpg"} alt={p.name} fill className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-chalk truncate">{p.name}</p>
                  <p className="text-xs text-muted truncate">{p.category?.name ?? "Vintage"}</p>
                </div>
                <span className="text-sm font-bold text-mustard">{formatMoney(p.price, "DZD")}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted">Recent orders</p>
              <h2 className="text-lg font-bold text-chalk">Latest orders</h2>
            </div>
            <Link href="/admin/orders" className="text-xs font-bold uppercase text-mustard hover:underline">VIEW ALL</Link>
          </div>
          <div className="space-y-4">
            {recentOrders.map((o) => (
              <div key={o.id} className="flex items-center justify-between border-b border-line pb-4 last:border-0 last:pb-0">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-chalk truncate">{o.number}</p>
                  <p className="text-xs text-muted truncate">{o.customer}</p>
                  <p className="text-xs text-muted">{formatDate(o.date)}</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-chalk">{formatMoney(o.total, "DZD")}</span>
                  <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded border ${o.status === "DELIVERED" ? "border-green text-green bg-green/10" : "border-mustard text-mustard bg-mustard/10"}`}>{o.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
