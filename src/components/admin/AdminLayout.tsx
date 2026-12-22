"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Settings,
  Home,
  Menu,
  X,
  Store,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/admin", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/admin/home", label: "Page d'accueil", icon: Home },
  { href: "/admin/products", label: "Produits", icon: Package },
  { href: "/admin/orders", label: "Commandes", icon: ShoppingCart },
  { href: "/admin/customers", label: "Clients", icon: Users },
  { href: "/admin/settings", label: "Paramètres", icon: Settings },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <div className="min-h-screen bg-ink text-chalk lg:flex">
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-charcoal px-4 lg:hidden">
        <Link href="/admin" className="flex items-center gap-2" aria-label="Tableau de bord pure_original">
          <Image src="/images/logo.webp" alt="pure_original" width={34} height={34} className="h-8 w-8 object-contain" priority />
          <span className="text-[10px] uppercase tracking-[0.18em] text-muted">Admin</span>
        </Link>
        <button
          onClick={() => setOpen(true)}
          className="flex h-9 w-9 items-center justify-center border border-line text-chalk hover:text-mustard"
          aria-label="Ouvrir le menu d'administration"
        >
          <Menu size={18} />
        </button>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-line bg-charcoal transition-transform duration-300 lg:static lg:z-0 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-4">
          <Link href="/admin" className="flex items-center gap-2.5" aria-label="Tableau de bord pure_original">
            <Image src="/images/logo.webp" alt="pure_original" width={44} height={44} className="h-11 w-11 object-contain" priority />
            <span className="text-[11px] uppercase tracking-[0.18em] text-muted">Admin</span>
          </Link>
          <button
            onClick={() => setOpen(false)}
            className="flex h-8 w-8 items-center justify-center text-chalk/70 hover:text-mustard lg:hidden"
            aria-label="Fermer le menu d'administration"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Navigation d'administration">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded px-3 py-2.5 text-sm font-bold uppercase tracking-[0.1em] transition-colors",
                  active
                    ? "bg-mustard text-ink"
                    : "text-chalk/60 hover:bg-surface hover:text-mustard",
                )}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-1 border-t border-line p-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 rounded px-3 py-2.5 text-sm font-bold uppercase tracking-[0.1em] text-chalk/60 transition-colors hover:bg-surface hover:text-mustard"
          >
            <Store size={17} />
            <span>Voir la boutique</span>
          </Link>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
