"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Plus, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { cn, formatMoney, parseTags } from "@/lib/utils";
import { SplatterMark, StarBurstMark } from "@/components/brand/Marks";
import type { ProductWithRelations } from "@/types";
import { addToCartAction } from "@/app/actions/cart";
import { toggleWishlistAction } from "@/app/actions/customer";
import { useToast } from "@/components/providers/ToastProvider";

export function ProductCard({
  product,
  index = 0,
  saved = false,
  compact = false,
}: {
  product: ProductWithRelations;
  index?: number;
  saved?: boolean;
  compact?: boolean;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [isSaved, setIsSaved] = useState(saved);
  const [pending, startTransition] = useTransition();
  const [hovered, setHovered] = useState(false);

  const images = product.images.length
    ? product.images
    : [{ imageUrl: "/images/products/tees-folded.jpg" }];
  const primary = images[0]?.imageUrl ?? "/images/products/tees-folded.jpg";
  const secondary = images[1]?.imageUrl ?? null;
  const stock = product.sizeMode === "MULTIPLE"
    ? product.variants.reduce((sum, v) => sum + v.stockQuantity, 0)
    : product.stockQuantity;
  const soldOut = stock <= 0;
  const discount = product.compareAtPrice && product.compareAtPrice > product.price;
  const tags = parseTags(product.tags);
  const label = discount
    ? "SALE"
    : product.featured
      ? "RARE FIND"
      : tags.some((tag) => /new|arrival/i.test(tag))
        ? "NEW"
        : "VINTAGE";

  function quickAdd() {
    if (product.sizeMode === "MULTIPLE" || product.sizeMode === "SINGLE") {
      router.push(`/product/${product.slug}#buy`);
      return;
    }
    startTransition(async () => {
      const result = await addToCartAction(product.id, null, 1);
      if (result.ok) {
        toast(result.message);
        window.dispatchEvent(new CustomEvent("cart:update", { detail: result.count }));
        router.refresh();
      } else {
        toast(result.message, "error");
      }
    });
  }

  function toggleFavorite() {
    startTransition(async () => {
      const result = await toggleWishlistAction(product.id);
      if (!result.ok) {
        toast(result.message, "error");
        return;
      }
      setIsSaved(result.saved);
      toast(result.message);
    });
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3) }}
      className="group relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="image-frame aspect-[3/4] border border-line">
        <Link href={`/product/${product.slug}`} className="absolute inset-0 z-10" aria-label={`View ${product.name}`} />
        <Image
          src={primary}
          alt={product.images[0]?.altText || product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={cn(
            "object-cover transition-all duration-500 group-hover:scale-[1.05]",
            secondary && hovered && "opacity-0",
          )}
        />
        {secondary && hovered && (
          <Image src={secondary} alt={`${product.name} — alternate view`} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover" />
        )}

        <span
          className={cn(
            "absolute left-2 top-2 z-20 yellow-strip px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-ink transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105",
            soldOut && "opacity-90",
          )}
        >
          {soldOut ? "SOLD OUT" : label}
        </span>

        <button
          onClick={toggleFavorite}
          disabled={pending}
          aria-label={isSaved ? "Remove from favourites" : "Save to favourites"}
          className="absolute right-2 top-2 z-20 flex h-8 w-8 items-center justify-center bg-ink/80 text-chalk backdrop-blur-sm transition-colors hover:text-mustard"
        >
          <Heart size={16} className={cn(isSaved && "fill-mustard text-mustard")} />
        </button>

        <SplatterMark className="pointer-events-none absolute -bottom-2 -right-2 z-10 h-20 w-20 text-mustard opacity-0 transition-all duration-300 group-hover:-translate-y-2 group-hover:translate-x-1 group-hover:opacity-70" />
        <StarBurstMark className="pointer-events-none absolute bottom-12 left-2 z-10 h-10 w-10 -rotate-12 text-chalk opacity-0 transition-all duration-300 group-hover:rotate-12 group-hover:opacity-60" />
        <svg viewBox="0 0 220 120" fill="none" className="pointer-events-none absolute inset-x-6 bottom-10 z-10 h-20 text-mustard opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-70" aria-hidden="true">
          <path d="M110 12c48-3 88 12 96 42 8 31-30 54-88 58-57 4-104-12-108-42C6 40 48 16 104 13c26-2 50 2 66 11" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>

        <div className="absolute inset-x-0 bottom-0 z-20 translate-y-full p-2 transition-transform duration-300 group-hover:translate-y-0">
          <button
            onClick={quickAdd}
            disabled={soldOut || pending}
            className="btn-primary w-full py-2.5 text-[10px]"
          >
            {soldOut ? "SOLD OUT" : product.sizeMode === "NONE" ? "QUICK ADD" : "SELECT SIZE"}
            {!soldOut && <Plus size={14} />}
          </button>
        </div>
      </div>

      <div className="pt-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link href={`/product/${product.slug}`} className="block truncate text-sm font-semibold text-chalk transition-colors hover:text-mustard">
              {product.name}
            </Link>
            <p className="mt-0.5 truncate text-[11px] uppercase tracking-wide text-muted">
              {product.category?.name ?? "Vintage"} · {product.condition}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className={cn("text-sm font-bold", discount ? "text-danger" : "text-mustard")}>{formatMoney(product.price)}</p>
            {discount && <p className="text-[10px] text-muted line-through">{formatMoney(product.compareAtPrice!)}</p>}
          </div>
        </div>
        {!compact && (
          <div className="mt-2 flex items-center justify-between text-[10px] uppercase tracking-wide">
            <span className={cn(soldOut ? "text-danger" : "text-success")}>
              {soldOut ? "Unavailable" : stock <= product.lowStockThreshold ? `Only ${stock} left` : "In stock"}
            </span>
            <Link href={`/product/${product.slug}`} className="flex items-center gap-1 text-muted hover:text-mustard">
              VIEW <ArrowUpRight size={11} />
            </Link>
          </div>
        )}
      </div>
    </motion.article>
  );
}
