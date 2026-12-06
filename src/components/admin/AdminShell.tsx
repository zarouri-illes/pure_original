"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutDashboard, Package, Tags, Layers3, Boxes, ShoppingCart, Users,
  BadgePercent, FileText, BarChart3, Settings2, Mail, UserCog, LogOut,
  Menu, X, ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { logoutAction } from "@/app/actions/auth";

const navGroups = [
  {
    label: "MANAGE",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/products", label: "Products", icon: Package },
      { href: "/admin/categories", label: "Categories", icon: Tags },
      { href: "/admin/collections", label: "Collections", icon: Layers3 },
      { href: "/admin/inventory", label: "Inventory", icon: Boxes },
      { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
      { href: "/admin/customers", label: "Customers", icon: Users },
      { href: "/admin/discounts", label: "Promotions", icon: BadgePercent },
      { href: "/admin/messages", label: "Messages", icon: Mail },
    ],
  },
  {
    label: "SYSTEM",
    items: [
      { href: "/admin/content", label: "Content", icon: FileText },
      { href: "/admin/reports", label: "Reports", icon: BarChart3 },
      { href: "/admin/settings", label: "Settings", icon: Settings2 },
      { href: "/admin/team", label: "Team", icon: UserCog },
    ],
  },
];

export function AdminShell({
  name,
  role,
  children,
}: {
  name: string;
  role: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
      {navGroups.map((group) => (
        <div key={group.label}>
          <p className="px-3 text-[9px] font-bold uppercase tracking-[0.2em] text-muted/70">{group.label}</p>
          <div className="mt-2 space-y-0.5">
            {group.items.map(({ href, label, icon: Icon }) => {
              const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors",
                    active ? "border-l-2 border-mustard bg-mustard/10 text-mustard" : "border-l-2 border-transparent text-muted hover:bg-surface hover:text-chalk",
                  )}
                >
                  <Icon size={16} /> {label}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-ink">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-line bg-charcoal lg:flex">
        <Link href="/admin" className="flex items-center gap-3 border-b border-line px-5 py-4">
          <Image src="/images/logo.webp" alt="pure_original" width={44} height={44} className="h-11 w-11" />
          <div>
            <p className="display text-lg leading-none text-chalk">ADMIN</p>
            <p className="hand text-base leading-none text-mustard">the back room</p>
          </div>
        </Link>
        {nav}
        <div className="border-t border-line p-3">
          <Link href="/" target="_blank" className="flex items-center gap-3 px-3 py-2 text-xs text-muted hover:text-mustard"><ExternalLink size={15} /> VIEW STORE</Link>
          <form action={logoutAction}>
            <button className="flex w-full items-center gap-3 px-3 py-2 text-xs text-muted hover:text-danger"><LogOut size={15} /> LOG OUT</button>
          </form>
        </div>
      </aside>

      <div className="lg:pl-60">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-ink/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setOpen(true)} aria-label="Open admin menu" className="flex h-9 w-9 items-center justify-center border border-line text-chalk lg:hidden"><Menu size={18} /></button>
            <Link href="/admin" className="flex items-center gap-2 lg:hidden">
              <Image src="/images/logo.webp" alt="pure_original" width={36} height={36} className="h-9 w-9" />
              <span className="display text-lg">ADMIN</span>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-[10px] font-bold uppercase tracking-widest text-mustard sm:block">{role}</span>
            <div className="flex h-9 w-9 items-center justify-center border border-line bg-surface text-xs font-bold text-chalk">{name.slice(0, 2).toUpperCase()}</div>
            <Link href="/" target="_blank" className="hidden h-9 items-center border border-line px-3 text-[10px] font-bold uppercase tracking-wider text-muted hover:border-mustard hover:text-mustard sm:flex">VIEW STORE</Link>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 bg-black/80 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.aside className="absolute left-0 top-0 flex h-full w-64 flex-col border-r border-line bg-charcoal" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} onClick={(event) => event.stopPropagation()}>
              <div className="flex items-center justify-between border-b border-line px-4 py-4">
                <span className="display text-xl">ADMIN</span>
                <button onClick={() => setOpen(false)} aria-label="Close menu"><X size={22} /></button>
              </div>
              {nav}
              <div className="border-t border-line p-3">
                <form action={logoutAction}><button className="flex w-full items-center gap-3 px-3 py-2 text-xs text-muted hover:text-danger"><LogOut size={15} /> LOG OUT</button></form>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
