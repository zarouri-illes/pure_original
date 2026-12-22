"use client";

import Link from "next/link";
import { mockProducts } from "@/lib/products";
import { formatMoney, cn } from "@/lib/utils";
import Image from "next/image";
import { Plus, Search, Filter, MoreHorizontal } from "lucide-react";
import { useState } from "react";

export default function AdminProductsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const products = mockProducts.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.slug.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const statuses = ["all", "PUBLISHED", "DRAFT", "HIDDEN"] as const;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="eyebrow text-sm uppercase tracking-[0.14em] text-muted">Catalogue</p>
          <h1 className="display text-3xl sm:text-4xl underline-mark inline-block">Produits</h1>
        </div>
        <Link href="/admin/products/new" className="btn-primary inline-flex items-center gap-2 text-sm px-4 py-2.5">
          <Plus size={16} /> Ajouter un produit
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="search"
            placeholder="Rechercher des produits…"
            className="w-full pl-10 pr-4 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="relative">
          <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="pl-10 pr-8 py-2.5 bg-charcoal border border-line rounded text-sm text-chalk focus:outline-none focus:border-mustard appearance-none cursor-pointer"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s === "all" ? "Tous les statuts" : ({ PUBLISHED: "Publié", DRAFT: "Brouillon", HIDDEN: "Masqué" } as Record<string, string>)[s] ?? s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse border border-line">
          <thead>
            <tr className="bg-charcoal">
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted">Produit</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted">Catégorie</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted text-right">Prix</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted text-center">Stock</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted text-center">Statut</th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {products.length ? (
              products.map((p) => {
                const stock = p.stockQuantity > 0;
                const stockClass = stock ? "border-green text-green bg-green/10" : "border-danger text-danger bg-danger/10";
                const statusClass = p.status === "PUBLISHED" ? "border-green text-green bg-green/10" : p.status === "DRAFT" ? "border-mustard text-mustard bg-mustard/10" : "border-muted text-muted bg-muted/10";
                return (
                  <tr key={p.id} className="group hover:bg-charcoal/30 transition-colors">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-10 w-10 shrink-0 rounded overflow-hidden border border-line">
                          <Image src={p.images[0]?.imageUrl ?? "/images/products/tees-folded.jpg"} alt={p.name} fill className="object-cover" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-chalk truncate">{p.name}</p>
                          <p className="text-xs text-muted truncate">{p.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-xs text-muted">{p.category?.name ?? "—"}</span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <span className="text-sm font-bold text-chalk">{formatMoney(p.price, "DZD")}</span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className={cn("text-xs font-bold uppercase px-2 py-1 rounded border", stockClass)}>
                        {stock ? `${p.stockQuantity} en stock` : "RUPTURE DE STOCK"}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className={cn("text-xs font-bold uppercase px-2 py-1 rounded border", statusClass)}>
                        {({ PUBLISHED: "Publié", DRAFT: "Brouillon", HIDDEN: "Masqué" } as Record<string, string>)[p.status] ?? p.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/admin/products/${p.id}`} className="p-2 text-chalk/60 hover:text-mustard transition-colors" title="Modifier">
                          <MoreHorizontal size={16} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted">Aucun produit trouvé.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="text-xs text-muted uppercase tracking-wider">
Affichage de {products.length} sur {mockProducts.length} produits (démo frontend — pas encore de backend)
      </div>
    </div>
  );
}
