"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink, Eye, Filter, PackageSearch, Pencil, Plus, RotateCcw, Search, Star } from "lucide-react";
import type { Product } from "@/lib/mock-data";
import { cn, formatMoney, totalStock } from "@/lib/utils";

const STATUS_LABELS: Record<string, string> = {
  PUBLISHED: "Publié",
  DRAFT: "Brouillon",
  HIDDEN: "Masqué",
  ARCHIVED: "Archivé",
};

function statusBadgeClass(status: string) {
  if (status === "PUBLISHED") return "border-green/40 bg-green/10 text-green";
  if (status === "DRAFT") return "border-mustard/40 bg-mustard/10 text-mustard";
  return "border-line bg-surface text-muted";
}

function stockState(product: Product) {
  const stock = totalStock(product);
  if (stock <= 0) return { stock, label: "Rupture", className: "border-danger/40 bg-danger/10 text-danger" };
  if (stock <= (product.lowStockThreshold || 3)) return { stock, label: `${stock} · stock bas`, className: "border-mustard/40 bg-mustard/10 text-mustard" };
  return { stock, label: `${stock} en stock`, className: "border-green/40 bg-green/10 text-green" };
}

type CategoryOption = { name: string; slug: string };

export function ProductsTable({ products, categories }: { products: Product[]; categories: CategoryOption[] }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const stats = useMemo(() => {
    const published = products.filter((product) => product.status === "PUBLISHED").length;
    const drafts = products.filter((product) => product.status === "DRAFT").length;
    const outOfStock = products.filter((product) => totalStock(product) <= 0).length;
    const lowStock = products.filter((product) => {
      const stock = totalStock(product);
      return stock > 0 && stock <= (product.lowStockThreshold || 3);
    }).length;
    const featured = products.filter((product) => product.featured).length;
    return { published, drafts, outOfStock, lowStock, featured };
  }, [products]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      const searchable = [product.name, product.slug, product.brand ?? "", product.sku ?? "", product.color ?? "", product.tags, product.category?.name ?? "", product.category?.slug ?? ""]
        .join(" ")
        .toLowerCase();
      if (query && !searchable.includes(query)) return false;
      if (statusFilter !== "all" && product.status !== statusFilter) return false;
      if (categoryFilter !== "all" && (product.category?.slug ?? "") !== categoryFilter) return false;
      if (featuredOnly && !product.featured) return false;
      const stock = totalStock(product);
      const threshold = product.lowStockThreshold || 3;
      if (stockFilter === "out" && stock > 0) return false;
      if (stockFilter === "low" && !(stock > 0 && stock <= threshold)) return false;
      if (stockFilter === "in" && stock <= 0) return false;
      return true;
    });
  }, [products, search, statusFilter, categoryFilter, stockFilter, featuredOnly]);

  const hasFilters = search.trim() !== "" || statusFilter !== "all" || categoryFilter !== "all" || stockFilter !== "all" || featuredOnly;
  function resetFilters() {
    setSearch("");
    setStatusFilter("all");
    setCategoryFilter("all");
    setStockFilter("all");
    setFeaturedOnly(false);
  }

  const statCards = [
    { label: "Total", value: products.length, detail: `${stats.featured} mis en avant` },
    { label: "Publiés", value: stats.published, detail: "visibles sur la boutique" },
    { label: "Brouillons", value: stats.drafts, detail: "non visibles" },
    { label: "Alertes stock", value: stats.outOfStock + stats.lowStock, detail: `${stats.outOfStock} rupture(s) · ${stats.lowStock} bas` },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-sm uppercase tracking-[0.14em] text-muted">Catalogue</p>
          <h1 className="display inline-block text-3xl underline-mark sm:text-4xl">Produits</h1>
          <p className="mt-2 text-sm text-muted">Gérez les fiches, prix, stocks, tailles et images affichés sur la boutique.</p>
        </div>
        <Link href="/admin/products/new" className="btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-sm">
          <Plus size={16} /> Ajouter un produit
        </Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.label} className="surface-card p-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted">{card.label}</p>
            <p className="mt-1 text-2xl font-bold text-chalk">{card.value}</p>
            <p className="mt-0.5 text-[11px] text-muted">{card.detail}</p>
          </div>
        ))}
      </div>

      <div className="surface-card space-y-3 p-4">
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_repeat(3,minmax(0,180px))]">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="search"
              placeholder="Rechercher nom, marque, SKU, tag…"
              className="w-full rounded border border-line bg-charcoal py-2.5 pl-10 pr-4 text-sm text-chalk focus:border-mustard focus:outline-none"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <div className="relative">
            <Filter size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <select
              aria-label="Filtrer par statut"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="w-full cursor-pointer appearance-none rounded border border-line bg-charcoal py-2.5 pl-9 pr-8 text-sm text-chalk focus:border-mustard focus:outline-none"
            >
              <option value="all">Tous les statuts</option>
              <option value="PUBLISHED">Publiés</option>
              <option value="DRAFT">Brouillons</option>
              <option value="HIDDEN">Masqués</option>
              <option value="ARCHIVED">Archivés</option>
            </select>
          </div>
          <div className="relative">
            <Filter size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <select
              aria-label="Filtrer par catégorie"
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="w-full cursor-pointer appearance-none rounded border border-line bg-charcoal py-2.5 pl-9 pr-8 text-sm text-chalk focus:border-mustard focus:outline-none"
            >
              <option value="all">Toutes catégories</option>
              <option value="">Sans catégorie</option>
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>{category.name}</option>
              ))}
            </select>
          </div>
          <div className="relative">
            <Filter size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <select
              aria-label="Filtrer par stock"
              value={stockFilter}
              onChange={(event) => setStockFilter(event.target.value)}
              className="w-full cursor-pointer appearance-none rounded border border-line bg-charcoal py-2.5 pl-9 pr-8 text-sm text-chalk focus:border-mustard focus:outline-none"
            >
              <option value="all">Tout le stock</option>
              <option value="in">En stock</option>
              <option value="low">Stock bas</option>
              <option value="out">Rupture</option>
            </select>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setFeaturedOnly((value) => !value)}
            className={cn(
              "inline-flex items-center gap-2 rounded border px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors",
              featuredOnly ? "border-mustard bg-mustard text-ink" : "border-line text-muted hover:border-mustard hover:text-mustard",
            )}
            aria-pressed={featuredOnly}
          >
            <Star size={13} className={featuredOnly ? "fill-current" : ""} /> Mis en avant uniquement
          </button>
          {hasFilters && (
            <button type="button" onClick={resetFilters} className="inline-flex items-center gap-1.5 text-xs font-bold text-mustard hover:underline">
              <RotateCcw size={13} /> Réinitialiser les filtres
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse border border-line text-left">
          <thead>
            <tr className="bg-charcoal">
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted">Produit</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted">Catégorie</th>
              <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-muted">Prix</th>
              <th className="px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-muted">Stock</th>
              <th className="px-4 py-3 text-center text-xs font-bold uppercase tracking-wider text-muted">Statut</th>
              <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-muted">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filtered.length ? (
              filtered.map((product) => {
                const stock = stockState(product);
                const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;
                return (
                  <tr key={product.id} className="group transition-colors hover:bg-charcoal/40">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <Link href={`/admin/products/${product.id}`} className="relative h-12 w-12 shrink-0 overflow-hidden rounded border border-line">
                          <Image src={product.images[0]?.imageUrl ?? "/images/products/rack-neutral.jpg"} alt={product.name} fill sizes="48px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                        </Link>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <Link href={`/admin/products/${product.id}`} className="truncate text-sm font-bold text-chalk hover:text-mustard">
                              {product.name}
                            </Link>
                            {product.featured && <Star size={13} className="shrink-0 fill-mustard text-mustard" aria-label="Mis en avant" />}
                          </div>
                          <p className="truncate text-xs text-muted">
                            {product.brand ? `${product.brand} · ` : ""}{product.sku || product.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-xs text-muted">{product.category?.name ?? "—"}</span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <span className="block text-sm font-bold text-chalk">{formatMoney(product.price, "DZD")}</span>
                      {hasDiscount && (
                        <span className="block text-[11px] text-muted line-through">{formatMoney(product.compareAtPrice!, "DZD")}</span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className={cn("inline-block rounded border px-2 py-1 text-[11px] font-bold uppercase", stock.className)}>
                        {stock.label}
                      </span>
                      {product.sizeMode === "MULTIPLE" && (
                        <p className="mt-1 text-[10px] text-muted">{product.variants.length} taille(s)</p>
                      )}
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className={cn("inline-block rounded border px-2 py-1 text-[11px] font-bold uppercase", statusBadgeClass(product.status))}>
                        {STATUS_LABELS[product.status] ?? product.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/products/${product.id}`}
                          className="inline-flex items-center gap-1.5 rounded border border-line px-3 py-1.5 text-xs font-bold text-chalk transition-colors hover:border-mustard hover:text-mustard"
                        >
                          <Pencil size={13} /> Modifier
                        </Link>
                        {product.status === "PUBLISHED" && (
                          <Link
                            href={`/product/${product.slug}`}
                            target="_blank"
                            className="rounded border border-line p-1.5 text-muted transition-colors hover:border-mustard hover:text-mustard"
                            title="Voir sur la boutique"
                            aria-label={`Voir ${product.name} sur la boutique`}
                          >
                            <ExternalLink size={14} />
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} className="px-4 py-14 text-center">
                  <PackageSearch size={34} className="mx-auto text-muted/60" />
                  <p className="mt-3 text-sm font-bold text-chalk">Aucun produit trouvé</p>
                  <p className="mt-1 text-xs text-muted">
                    {products.length ? "Essayez de modifier ou réinitialiser les filtres." : "Ajoutez votre premier produit pour commencer."}
                  </p>
                  {hasFilters && (
                    <button type="button" onClick={resetFilters} className="btn-outline mt-4 text-xs">
                      <RotateCcw size={13} /> Réinitialiser
                    </button>
                  )}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-muted">
        <span>Affichage de {filtered.length} sur {products.length} produit(s)</span>
        <Link href="/" target="_blank" className="inline-flex items-center gap-1.5 font-bold text-mustard hover:underline">
          <Eye size={13} /> Voir la boutique
        </Link>
      </div>
    </div>
  );
}
