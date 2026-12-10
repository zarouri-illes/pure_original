"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { LayoutDashboard, Package, ShoppingCart, Users, Settings, CreditCard, BarChart, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) setCollapsed(true);
  }, []);

  return (
    <div className="min-h-screen bg-ink text-chalk">
      <aside className={`fixed inset-y-0 left-0 z-40 w-60 border-r border-line transform transition-transform duration-300 ${collapsed ? "-translate-x-full" : "translate-x-0"} lg:relative lg:translate-x-0 lg:${collapsed ? "-translate-x-full w-16" : ""}`}>
        <div className="flex h-16 items-center justify-between border-b border-line bg-charcoal px-4">
          <Link href="/admin" className="flex items-center gap-2 font-display font-bold tracking-wider text-mustard">
            <span className="text-xl">P_O</span>
            {!collapsed && <span className="text-[11px] uppercase tracking-[0.18em]">ADMIN</span>}
          </Link>
          <button onClick={() => setCollapsed((v) => !v)} className="p-2 hover:bg-surface rounded text-chalk/80 lg:hidden" aria-label="Toggle sidebar">
            {collapsed ? "<" : ">"}
          </button>
        </div>
        <nav className="py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 px-4 py-3 text-sm font-bold uppercase tracking-[0.12em] transition-colors", active ? "bg-mustard text-ink" : "text-chalk/60 hover:text-mustard hover:bg-charcoal/50")}>
                <Icon size={16} />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
          <div className="mt-8 border-t border-line pt-4">
            <button className="flex items-center gap-3 px-4 py-3 text-sm font-bold uppercase tracking-[0.12em] text-danger hover:bg-charcoal/50 transition-colors">
              <LogOut size={16} />
              <span>LOG OUT</span>
            </button>
          </div>
        </nav>
      </aside>

      {collapsed && (
        <div className="fixed inset-y-0 left-0 z-40 bg-black/40 backdrop-blur lg:hidden" onClick={() => setCollapsed(false)} />
      )}

      <div className={`lg:pl-60 lg:${collapsed ? "pl-16" : ""} p-4 sm:p-6 lg:p-8`}>
        {children}
      </div>
    </div>
  );
}
