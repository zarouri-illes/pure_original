"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { ProductCard } from "@/components/store/ProductCard";
import { toggleWishlistAction } from "@/app/actions/customer";
import { useToast } from "@/components/providers/ToastProvider";
import type { ProductWithRelations } from "@/types";

export function WishlistGrid({ products }: { products: ProductWithRelations[] }) {
  const router = useRouter();
  const { toast } = useToast();
  const [removed, setRemoved] = useState<string[]>([]);
  const [pending, startTransition] = useTransition();
  const visible = products.filter((product) => !removed.includes(product.id));

  function remove(id: string) {
    startTransition(async () => {
      const result = await toggleWishlistAction(id);
      if (result.ok) {
        setRemoved((current) => [...current, id]);
        toast(result.message);
        router.refresh();
      }
    });
  }

  if (visible.length === 0) return null;

  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
      {visible.map((product, index) => (
        <div key={product.id} className="relative">
          <ProductCard product={product} index={index} saved />
          <button
            onClick={() => remove(product.id)}
            disabled={pending}
            aria-label={`Remove ${product.name} from favourites`}
            className="absolute bottom-1 right-1 z-20 flex h-8 w-8 items-center justify-center border border-line bg-charcoal text-muted hover:border-danger hover:text-danger"
          >
            <Trash2 size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
