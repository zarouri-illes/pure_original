"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Star, Copy, Archive, Trash2, Eye, EyeOff, Loader2 } from "lucide-react";
import {
  setProductStatusAction,
  toggleFeaturedAction,
  duplicateProductAction,
  deleteProductAction,
} from "@/app/actions/admin";
import { useToast } from "@/components/providers/ToastProvider";
import { cn, formatMoney } from "@/lib/utils";

type Row = {
  id: string;
  name: string;
  slug: string;
  price: number;
  status: string;
  featured: boolean;
  stock: number;
  image: string | null;
};

export function ProductRowActions({ product }: { product: Row }) {
  const router = useRouter();
  const { toast } = useToast();
  const [pending, startTransition] = useTransition();
  const [busy, setBusy] = useState<string | null>(null);

  function run(key: string, action: () => Promise<unknown>, message: string) {
    setBusy(key);
    startTransition(async () => {
      try {
        await action();
        toast(message);
        router.refresh();
      } catch (error) {
        toast(error instanceof Error ? error.message : "Action failed.", "error");
      } finally {
        setBusy(null);
      }
    });
  }

  return (
    <div className="flex items-center justify-end gap-1">
      <button
        onClick={() => run("status", () => setProductStatusAction(product.id, product.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED"), "Status updated")}
        title={product.status === "PUBLISHED" ? "Unpublish" : "Publish"}
        aria-label={product.status === "PUBLISHED" ? "Unpublish" : "Publish"}
        disabled={pending}
        className="p-1.5 text-muted hover:text-mustard"
      >
        {busy === "status" ? <Loader2 size={15} className="animate-spin" /> : product.status === "PUBLISHED" ? <Eye size={15} /> : <EyeOff size={15} />}
      </button>
      <button
        onClick={() => run("featured", () => toggleFeaturedAction(product.id), "Featured updated")}
        title="Toggle featured"
        aria-label="Toggle featured"
        disabled={pending}
        className={cn("p-1.5 hover:text-mustard", product.featured ? "text-mustard" : "text-muted")}
      >
        <Star size={15} className={product.featured ? "fill-mustard" : ""} />
      </button>
      <button
        onClick={() => run("archive", () => setProductStatusAction(product.id, "ARCHIVED"), "Product archived")}
        title="Archive"
        aria-label="Archive"
        disabled={pending}
        className="p-1.5 text-muted hover:text-chalk"
      >
        <Archive size={15} />
      </button>
      <button
        onClick={() => run("duplicate", () => duplicateProductAction(product.id), "Product duplicated")}
        title="Duplicate"
        aria-label="Duplicate"
        disabled={pending}
        className="p-1.5 text-muted hover:text-chalk"
      >
        <Copy size={15} />
      </button>
      <button
        onClick={() => {
          if (!confirm(`Permanently delete "${product.name}"? This cannot be undone.`)) return;
          run("delete", () => deleteProductAction(product.id), "Product deleted");
        }}
        title="Delete"
        aria-label="Delete"
        disabled={pending}
        className="p-1.5 text-muted hover:text-danger"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}

export function ProductThumb({ product }: { product: Row }) {
  return (
    <div className="relative h-12 w-10 shrink-0 overflow-hidden bg-[#e8e6e1]">
      {product.image && <Image src={product.image} alt={product.name} fill sizes="40px" className="object-cover" />}
    </div>
  );
}

export function ProductPrice({ cents }: { cents: number }) {
  return <span className="font-semibold text-mustard">{formatMoney(cents)}</span>;
}

