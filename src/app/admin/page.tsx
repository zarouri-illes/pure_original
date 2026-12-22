import Link from "next/link";
import Image from "next/image";
import { getAllProducts, totalStock } from "@/lib/products";
import { getAdminMessages, getAdminOrders } from "@/lib/admin-data";
import { getHomeSettings, getStoreSettings } from "@/lib/settings";
import { formatMoney, formatDate, cn } from "@/lib/utils";
import {
  AlertTriangle, ArrowUpRight, Eye, MessageSquare, Package, ShoppingCart, TrendingUp, Users,
} from "lucide-react";

export const dynamic = "force-dynamic";

const ORDER_STATUS_LABELS: Record<string, string> = {
  PENDING: "En attente", CONFIRMED: "Confirmée", PROCESSING: "Préparation", READY: "Prête",
  SHIPPED: "Expédiée", DELIVERED: "Livrée", CANCELLED: "Annulée", RETURNED: "Retournée",
};
const PRODUCT_STATUS_LABELS: Record<string, string> = {
  PUBLISHED: "Publié", DRAFT: "Brouillon", HIDDEN: "Masqué", ARCHIVED: "Archivé",
};

function statusBadge(status: string) {
  if (["DELIVERED", "PUBLISHED"].includes(status)) return "border-green text-green bg-green/10";
  if (["CANCELLED", "RETURNED", "HIDDEN", "ARCHIVED"].includes(status)) return "border-danger text-danger bg-danger/10";
  if (["PENDING", "DRAFT"].includes(status)) return "border-mustard text-mustard bg-mustard/10";
  return "border-line text-muted bg-surface";
}

export default async function AdminDashboardPage() {
  const [allProducts, orders, messages, home, store] = await Promise.all([
    getAllProducts(),
    getAdminOrders(),
    getAdminMessages(),
    getHomeSettings(),
    getStoreSettings(),
  ]);

  const published = allProducts.filter((product) => product.status === "PUBLISHED");
  const drafts = allProducts.filter((product) => product.status === "DRAFT");
  const outOfStock = published.filter((product) => totalStock(product) <= 0);
  const lowStock = published.filter((product) => {
    const stock = totalStock(product);
    const threshold = product.lowStockThreshold || store.lowStockThreshold;
    return stock > 0 && stock <= threshold;
  });
  const featuredPublished = published.filter((product) => product.featured).length;
  const pendingOrders = orders.filter((order) => ["PENDING", "CONFIRMED", "PROCESSING", "READY"].includes(order.status));
  const newMessages = messages.filter((message) => message.status === "NEW");
  const revenue = orders
    .filter((order) => order.status !== "CANCELLED" && order.status !== "RETURNED")
    .reduce((sum, order) => sum + order.total, 0);
  const customerCount = new Set(orders.map((order) => order.email)).size;

  const statCards = [
    { title: "Produits publiés", value: String(published.length), detail: `${allProducts.length} au total · ${drafts.length} brouillon(s)`, icon: Package, href: "/admin/products" },
    { title: "Commandes", value: String(orders.length), detail: `${pendingOrders.length} à traiter`, icon: ShoppingCart, href: "/admin/orders" },
    { title: "Messages clients", value: String(newMessages.length), detail: `${messages.length} au total · ${customerCount} client(s)`, icon: MessageSquare, href: "/admin/customers#messages" },
    { title: "Chiffre d'affaires", value: formatMoney(revenue, "DZD"), detail: "Hors commandes annulées et retours", icon: TrendingUp, href: "/admin/orders" },
  ];

  const alerts = [
    outOfStock.length > 0 && { level: "danger", text: `${outOfStock.length} produit(s) publié(s) en rupture de stock`, href: "/admin/products" },
    lowStock.length > 0 && { level: "warning", text: `${lowStock.length} produit(s) publié(s) avec un stock bas`, href: "/admin/products" },
    drafts.length > 0 && { level: "info", text: `${drafts.length} brouillon(s) non visible(s) sur la boutique`, href: "/admin/products" },
    featuredPublished === 0 && { level: "warning", text: "Aucun produit publié n'est mis en avant sur la page d'accueil", href: "/admin/products" },
    newMessages.length > 0 && { level: "info", text: `${newMessages.length} nouveau(x) message(s) de contact à lire`, href: "/admin/customers#messages" },
  ].filter(Boolean) as { level: string; text: string; href: string }[];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-sm uppercase tracking-[0.14em] text-muted">Tableau de bord</p>
          <h1 className="display inline-block text-3xl underline-mark sm:text-4xl">Pilotage de la boutique</h1>
          <p className="mt-2 text-sm text-muted">Vue d&apos;ensemble du catalogue, des commandes et du contenu publié sur le site client.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/" target="_blank" className="btn-outline inline-flex items-center gap-2 text-xs">
            <Eye size={15} /> Voir la boutique
          </Link>
          <Link href="/admin/home" className="btn-outline inline-flex items-center gap-2 text-xs">
            Modifier l&apos;accueil
          </Link>
          <Link href="/admin/products/new" className="btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-xs">
            + Ajouter un produit
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <Link key={card.title} href={card.href} className="surface-card group relative overflow-hidden p-5 transition-colors hover:border-mustard">
            <div className="absolute -right-4 -top-4 h-12 w-12 rounded-full bg-mustard/10 blur-sm" />
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-muted">{card.title}</p>
                <p className="mt-1 truncate text-2xl font-bold text-chalk">{card.value}</p>
                <p className="mt-1 text-[11px] text-muted">{card.detail}</p>
              </div>
              <card.icon size={20} className="shrink-0 text-mustard transition-transform group-hover:scale-110" />
            </div>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5 lg:gap-8">
        <div className="space-y-6 lg:col-span-3">
          <section className="surface-card p-6">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted">Contenu publié sur le site</p>
                <h2 className="display text-lg text-chalk">Page d&apos;accueil</h2>
              </div>
              <Link href="/admin/home" className="inline-flex items-center gap-1 text-xs font-bold uppercase text-mustard hover:underline">
                Modifier <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="rounded border border-line bg-ink/50 p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-mustard">{home.hero.eyebrow}</p>
              <p className="display mt-2 text-2xl text-chalk">{home.hero.title}</p>
              <p className="mt-2 line-clamp-2 text-sm text-muted">{home.hero.subtitle}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
                <span className="rounded border border-mustard/40 bg-mustard/10 px-2 py-1 font-bold text-mustard">{home.hero.primaryCta.label} → {home.hero.primaryCta.href}</span>
                <span className={cn("rounded border px-2 py-1 font-bold", home.promo.enabled ? "border-green/40 bg-green/10 text-green" : "border-line text-muted")}>
                  Promo {home.promo.enabled ? "active" : "désactivée"}
                </span>
                <span className="rounded border border-line px-2 py-1 text-muted">Sélection : {featuredPublished} produit(s)</span>
                <span className="rounded border border-line px-2 py-1 text-muted">{published.length} produit(s) visible(s)</span>
              </div>
            </div>
          </section>

          <section className="surface-card p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted">À traiter</p>
                <h2 className="display text-lg text-chalk">Alertes & tâches</h2>
              </div>
              <span className="rounded border border-line px-2 py-1 text-xs font-bold text-muted">{alerts.length}</span>
            </div>
            {alerts.length ? (
              <ul className="space-y-2">
                {alerts.map((alert) => (
                  <li key={alert.text}>
                    <Link href={alert.href} className="flex items-center gap-3 rounded border border-line bg-ink/30 px-3 py-2.5 text-sm text-chalk transition-colors hover:border-mustard">
                      <AlertTriangle size={15} className={alert.level === "danger" ? "shrink-0 text-danger" : alert.level === "warning" ? "shrink-0 text-mustard" : "shrink-0 text-muted"} />
                      <span className="flex-1">{alert.text}</span>
                      <ArrowUpRight size={14} className="shrink-0 text-muted" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded border border-green/30 bg-green/10 px-3 py-3 text-sm text-green">Tout est à jour : aucun produit en alerte et aucun message en attente.</p>
            )}
          </section>

          <section className="surface-card p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted">Catalogue</p>
                <h2 className="display text-lg text-chalk">Produits récents</h2>
              </div>
              <Link href="/admin/products" className="text-xs font-bold uppercase text-mustard hover:underline">Gérer</Link>
            </div>
            <div className="space-y-4">
              {allProducts.slice(0, 5).map((product) => (
                <Link key={product.id} href={`/admin/products/${product.id}`} className="flex items-center gap-4 border-b border-line pb-4 last:border-0 last:pb-0">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded border border-line">
                    <Image src={product.images[0]?.imageUrl ?? "/images/products/rack-neutral.jpg"} alt={product.name} fill className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-chalk">{product.name}</p>
                    <p className="truncate text-xs text-muted">{product.category?.name ?? "Sans catégorie"} · stock {totalStock(product)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-mustard">{formatMoney(product.price, "DZD")}</p>
                    <span className={cn("mt-1 inline-block rounded border px-2 py-0.5 text-[10px] font-bold uppercase", statusBadge(product.status))}>
                      {PRODUCT_STATUS_LABELS[product.status] ?? product.status}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6 lg:col-span-2">
          <section className="surface-card p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted">Ventes</p>
                <h2 className="display text-lg text-chalk">Commandes récentes</h2>
              </div>
              <Link href="/admin/orders" className="text-xs font-bold uppercase text-mustard hover:underline">Voir tout</Link>
            </div>
            {orders.length ? (
              <div className="space-y-4">
                {orders.slice(0, 5).map((order) => (
                  <div key={order.id} className="border-b border-line pb-4 last:border-0 last:pb-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-chalk">{order.orderNumber}</p>
                        <p className="truncate text-xs text-muted">{order.customerName} · {order.wilaya || "—"}</p>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-chalk">{formatMoney(order.total, "DZD")}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="text-[11px] text-muted">{formatDate(order.createdAt)}</span>
                      <span className={cn("rounded border px-2 py-0.5 text-[10px] font-bold uppercase", statusBadge(order.status))}>
                        {ORDER_STATUS_LABELS[order.status] ?? order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted">Aucune commande pour le moment.</p>
            )}
          </section>

          <section className="surface-card p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted">Formulaire de contact</p>
                <h2 className="display text-lg text-chalk">Derniers messages</h2>
              </div>
              <Link href="/admin/customers#messages" className="text-xs font-bold uppercase text-mustard hover:underline">Voir tout</Link>
            </div>
            {messages.length ? (
              <div className="space-y-4">
                {messages.slice(0, 4).map((message) => (
                  <div key={message.id} className="border-b border-line pb-4 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-bold text-chalk">{message.name}</p>
                      <span className={cn("shrink-0 rounded border px-2 py-0.5 text-[10px] font-bold uppercase", message.status === "NEW" ? "border-mustard/40 bg-mustard/10 text-mustard" : "border-line text-muted")}>
                        {message.status === "NEW" ? "Nouveau" : message.status}
                      </span>
                    </div>
                    <p className="truncate text-xs text-muted">{message.email}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-chalk/80">{message.message}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted">Aucun message reçu.</p>
            )}
          </section>

          <section className="surface-card p-5">
            <div className="flex items-center gap-3">
              <Users size={18} className="text-mustard" />
              <div className="text-sm text-muted">
                <span className="font-bold text-chalk">{customerCount}</span> client(s) identifié(s) via les commandes.
                <Link href="/admin/customers" className="ml-1 text-mustard hover:underline">Voir les clients</Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
