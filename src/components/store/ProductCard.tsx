"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/providers/ToastProvider";
import { useCart } from "@/components/providers/CartProvider";
import { cn, formatMoney, parseTags } from "@/lib/utils";
import { SplatterMark, StarBurstMark } from "@/components/brand/Marks";

type Product = { id:string; name:string; slug:string; price:number; compareAtPrice:number|null; condition:string; featured:boolean; tags:string; sizeMode:"NONE"|"SINGLE"|"MULTIPLE"; stockQuantity:number; singleSize:string|null; variants:{stockQuantity:number}[]; images:{imageUrl:string; altText?:string|null}[]; category:{name:string}|null };

function stockOf(p: Product) { return p.sizeMode === "MULTIPLE" ? p.variants.reduce((s,v)=>s+v.stockQuantity,0) : p.stockQuantity; }

export function ProductCard({ product, index = 0, saved = false }: { product: Product; index?: number; saved?: boolean; }) {
  const { toast } = useToast();
  const { addItem } = useCart();
  const router = useRouter();
  const [isSaved, setIsSaved] = useState(saved);
  const image = product.images[0]?.imageUrl ?? "/images/products/tees-folded.jpg";
  const hover = product.images[1]?.imageUrl ?? image;
  const stock = stockOf(product);
  const soldOut = stock <= 0;
  const low = !soldOut && stock <= 2;
  const tag = parseTags(product.tags)[0];
  const label = soldOut ? "ÉPUISÉ" : low ? `RARE / ${stock} RESTANTS` : product.featured ? "TROUVAILLE RARE" : tag ? tag.toUpperCase() : "PIÈCE UNIQUE";
  const discount = product.compareAtPrice && product.compareAtPrice > product.price ? Math.round((1 - product.price / product.compareAtPrice) * 100) : null;

  function quickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (soldOut) return;
    if (product.sizeMode === "MULTIPLE") {
      router.push(`/product/${product.slug}`);
      return;
    }
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image,
      variantId: null,
      variantName: product.sizeMode === "SINGLE" ? product.singleSize : null,
      unitPrice: product.price,
      quantity: 1,
      maxStock: stock,
    });
    toast(`${product.name} ajouté au panier.`, "success");
  }
  function toggleFavorite(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved((v) => !v);
    toast("Démo statique — les favoris ne sont pas encore enregistrés.", "error");
  }

  return (
    <motion.article initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.35) }} className="group">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="poster-card relative aspect-[3/4] overflow-hidden bg-concrete">
          <Image src={image} alt={product.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className={cn("object-cover transition duration-700 group-hover:scale-[1.04]", hover !== image && "group-hover:opacity-0")} />
          {hover !== image && <Image src={hover} alt="" fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover opacity-0 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100" />}
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className={cn("absolute left-2 top-2 z-20 yellow-strip px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-ink transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105", soldOut && "opacity-90")}>{label}</span>
          {discount && !soldOut && <span className="absolute left-2 top-10 z-20 bg-danger px-2 py-1 text-[9px] font-black uppercase tracking-wider text-chalk">-{discount}%</span>}
          <button onClick={toggleFavorite} aria-label="Enregistrer" className="absolute right-2 top-2 z-20 flex h-8 w-8 items-center justify-center bg-ink/80 text-chalk backdrop-blur-sm transition-colors hover:text-mustard">
            <Heart size={16} className={cn(isSaved && "fill-mustard text-mustard")} />
          </button>
          <SplatterMark className="pointer-events-none absolute -bottom-2 -right-2 z-10 h-20 w-20 text-mustard opacity-0 transition-all duration-300 group-hover:-translate-y-2 group-hover:translate-x-1 group-hover:opacity-70" />
          <StarBurstMark className="pointer-events-none absolute bottom-12 left-2 z-10 h-10 w-10 -rotate-12 text-chalk opacity-0 transition-all duration-300 group-hover:rotate-12 group-hover:opacity-60" />
          <svg viewBox="0 0 220 120" fill="none" className="pointer-events-none absolute inset-x-6 bottom-10 z-10 h-20 text-mustard opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-70" aria-hidden="true">
            <path d="M110 12c48-3 88 12 96 42 8 31-30 54-88 58-57 4-104-12-108-42C6 40 48 16 104 13c26-2 50 2 66 11" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-x-0 bottom-0 z-20 translate-y-full p-2 transition-transform duration-300 group-hover:translate-y-0">
            <button onClick={quickAdd} disabled={soldOut} className="btn-primary w-full py-2.5 text-[10px]">{soldOut ? "ÉPUISÉ" : product.sizeMode === "NONE" ? "AJOUT RAPIDE" : "CHOISIR LA TAILLE"}{!soldOut && <Plus size={14} />}</button>
          </div>
        </div>
        <div className="pt-3">
          <p className="text-[10px] uppercase tracking-[0.14em] text-muted">{product.category?.name ?? "Hiver"}</p>
          <h3 className="mt-1 line-clamp-2 font-display text-base leading-tight tracking-wide text-chalk">{product.name}</h3>
          <div className="mt-2 flex items-center gap-2">
            <span className={cn("text-sm font-bold", product.compareAtPrice && product.compareAtPrice > product.price ? "text-danger" : "text-chalk")}>{formatMoney(product.price, "DZD")}</span>
            {product.compareAtPrice && product.compareAtPrice > product.price && <span className="text-xs text-muted line-through">{formatMoney(product.compareAtPrice, "DZD")}</span>}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
