"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, ArrowUpRight } from "lucide-react";
import { formatMoney } from "@/lib/utils";

type Suggestion = {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  category: string | null;
  stock: number;
};

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      document.body.style.overflow = "";
      setQuery("");
      setResults([]);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open || query.trim().length < 2) {
      setResults([]);
      return;
    }
    let cancelled = false;
    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await response.json();
        if (!cancelled) setResults(data.products ?? []);
      } catch {
        if (!cancelled) setResults([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 220);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, open]);

  if (!open) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex justify-center bg-black/80 px-4 pt-[10vh] backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Rechercher des produits"
    >
      <motion.div
        className="h-fit w-full max-w-2xl border border-line bg-charcoal"
        initial={{ opacity: 0, y: -24, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.25 }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <Search size={22} className="text-mustard" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") onClose();
              if (event.key === "Enter" && query.trim()) {
                onClose();
                window.location.href = `/search?q=${encodeURIComponent(query.trim())}`;
              }
            }}
            placeholder="Rechercher une marque, une veste, une doudoune…"
            className="flex-1 bg-transparent text-lg text-chalk outline-none placeholder:text-muted/60"
            aria-label="Rechercher des produits"
          />
          <button onClick={onClose} aria-label="Fermer la recherche" className="text-muted hover:text-chalk">
            <X size={22} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {loading && <p className="p-6 text-center text-sm text-muted">Recherche dans le catalogue…</p>}
          {!loading && query.trim().length < 2 && (
            <div className="p-8 text-center">
              <p className="hand text-2xl text-mustard">Tu cherches quoi ?</p>
              <p className="mt-2 text-sm text-muted">Essaie « north face », « doudoune », « veste » ou une marque.</p>
            </div>
          )}
          {!loading && query.trim().length >= 2 && results.length === 0 && (
            <div className="p-8 text-center">
              <p className="display text-2xl text-chalk">AUCUN RÉSULTAT</p>
              <p className="mt-2 text-sm text-muted">Rien à ce nom. Essaie un autre mot.</p>
            </div>
          )}
          {!loading && results.length > 0 && (
            <ul className="space-y-1">
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/product/${product.slug}`}
                    onClick={onClose}
                    className="group flex items-center gap-4 p-2 transition-colors hover:bg-surface"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-[#e8e6e1]">
                      <Image src={product.image} alt={product.name} fill sizes="64px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-chalk">{product.name}</p>
                      <p className="text-xs text-muted">{product.category ?? "Hiver"}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-mustard">{formatMoney(product.price)}</p>
                      {product.stock === 0 && <p className="text-[10px] uppercase text-danger">Épuisé</p>}
                    </div>
                    <ArrowUpRight size={18} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mustard" />
                  </Link>
                </li>
              ))}
              <li className="border-t border-line pt-3">
                <Link
                  href={`/search?q=${encodeURIComponent(query)}`}
                  onClick={onClose}
                  className="btn-outline w-full"
                >
                  VOIR TOUS LES RÉSULTATS <ArrowUpRight size={15} />
                </Link>
              </li>
            </ul>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function SearchTrigger({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label="Rechercher"
      className="relative flex h-10 w-10 items-center justify-center border border-line text-chalk transition-colors hover:border-mustard hover:text-mustard"
    >
      <Search size={19} />
    </button>
  );
}
