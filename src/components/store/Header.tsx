"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Heart, ShoppingBag, Search, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { SearchOverlay } from "@/components/store/SearchOverlay";
import { CartDrawer } from "@/components/store/CartDrawer";
import { useCart } from "@/components/providers/CartProvider";

type CategoryLink = { name: string; slug: string };
const mainLinks = [
  { href: "/", label: "ACCUEIL" },
  { href: "/catalogue", label: "CATALOGUE" },
  { href: "/catalogue?sort=newest", label: "NOUVEAUTÉS" },
  { href: "/contact", label: "CONTACT" },
];

export function Header({ categories }: { categories: CategoryLink[] }) {
  const pathname = usePathname();
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  useEffect(() => { setMenuOpen(false); setCategoriesOpen(false); }, [pathname]);
  useEffect(() => { document.body.style.overflow = menuOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [menuOpen]);
  useEffect(() => {
    const handler = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); setSearchOpen(false); setCartOpen(false); setCategoriesOpen(false); } };
    window.addEventListener("keydown", handler); return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur-md">
        <div className="site-container flex h-16 items-center justify-between gap-4 sm:h-20">
          <button onClick={() => setMenuOpen(true)} aria-label="Ouvrir le menu" className="flex h-10 w-10 items-center justify-center border border-line text-chalk lg:hidden"><Menu size={20} /></button>
          <Link href="/" className="relative h-11 w-11 shrink-0 sm:h-14 sm:w-14" aria-label="Accueil pure_original">
            <Image src="/images/logo.webp" alt="pure_original — vestes & doudounes" fill sizes="56px" priority className="object-contain" />
          </Link>
          <nav className="hidden items-center gap-5 xl:flex 2xl:gap-7" aria-label="Navigation principale">
            {mainLinks.map((link) => (
              <Link key={link.href} href={link.href} className={cn("hover-underline text-[11px] font-bold uppercase tracking-[0.14em] text-chalk/85 transition-colors hover:text-mustard", pathname === link.href && "text-mustard")}>{link.label}</Link>
            ))}
            <div className="relative" onMouseEnter={() => setCategoriesOpen(true)} onMouseLeave={() => setCategoriesOpen(false)}>
              <button onClick={() => setCategoriesOpen((v) => !v)} className="hover-underline flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-chalk/85 transition-colors hover:text-mustard" aria-expanded={categoriesOpen}>CATÉGORIES <ChevronDown size={13} /></button>
              <AnimatePresence>
                {categoriesOpen && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="absolute left-0 top-full z-50 w-56 border border-line bg-charcoal p-2 shadow-2xl">
                    {categories.map((category) => (
                      <Link key={category.slug} href={`/category/${category.slug}`} className="block px-3 py-2 text-xs uppercase tracking-wide text-muted transition-colors hover:bg-surface hover:text-mustard">{category.name}</Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button onClick={() => setSearchOpen(true)} aria-label="Rechercher" className="flex h-10 w-10 items-center justify-center border border-line text-chalk transition-colors hover:border-mustard hover:text-mustard"><Search size={18} /></button>
            <Link href="/wishlist" aria-label="Favoris" className="hidden h-10 w-10 items-center justify-center border border-line text-chalk transition-colors hover:border-mustard hover:text-mustard sm:flex"><Heart size={18} /></Link>
            <button onClick={() => setCartOpen(true)} aria-label="Ouvrir le panier" className="relative flex h-10 items-center gap-2 border border-mustard bg-mustard px-3 text-ink transition-transform hover:-translate-y-0.5">
              <ShoppingBag size={18} /><span className="text-xs font-bold">{count}</span>
            </button>
          </div>
        </div>
        <div className="border-t border-line xl:hidden">
          <div className="no-scrollbar site-container flex gap-5 overflow-x-auto py-2.5">
            {mainLinks.map((link) => <Link key={link.href} href={link.href} className="shrink-0 text-[10px] font-bold uppercase tracking-[0.14em] text-muted hover:text-mustard">{link.label}</Link>)}
            {categories.slice(0, 5).map((c) => <Link key={c.slug} href={`/category/${c.slug}`} className="shrink-0 text-[10px] font-bold uppercase tracking-[0.14em] text-muted hover:text-mustard">{c.name}</Link>)}
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="fixed inset-0 z-[95] bg-black/80" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenuOpen(false)}>
            <motion.div className="absolute left-0 top-0 flex h-full w-[min(340px,88vw)] flex-col border-r border-line bg-charcoal p-6" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", damping: 30, stiffness: 260 }} onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between">
                <Image src="/images/logo.webp" alt="pure_original" width={64} height={64} className="h-16 w-16" />
                <button onClick={() => setMenuOpen(false)} aria-label="Fermer le menu" className="text-muted hover:text-chalk"><X size={24} /></button>
              </div>
              <nav className="mt-8 flex flex-col gap-1" aria-label="Navigation mobile">
                {mainLinks.map((link, index) => (
                  <motion.div key={link.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * index }}>
                    <Link href={link.href} className="display block border-b border-line py-3 text-2xl text-chalk hover:text-mustard">{link.label}</Link>
                  </motion.div>
                ))}
              </nav>
              <p className="eyebrow mt-8 text-lg">CATÉGORIES</p>
              <div className="mt-2 flex flex-wrap gap-2">{categories.map((c) => <Link key={c.slug} href={`/category/${c.slug}`} className="chip hover:chip-active">{c.name}</Link>)}</div>
              <div className="mt-auto border-t border-line pt-6">
                <Link href="/wishlist" className="btn-outline w-full"><Heart size={15} /> FAVORIS</Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>{searchOpen && <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />}</AnimatePresence>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
