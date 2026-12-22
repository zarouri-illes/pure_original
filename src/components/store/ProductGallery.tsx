"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

type GalleryImage = { imageUrl: string; altText: string | null };

export function ProductGallery({ images, name }: { images: GalleryImage[]; name: string }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const list = images.length ? images : [{ imageUrl: "/images/products/tees-folded.jpg", altText: name }];

  function step(direction: number) {
    setActive((current) => (current + direction + list.length) % list.length);
  }

  return (
    <>
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-line bg-[#e8e6e1]">
        <AnimatePresence mode="wait">
          <motion.div
            key={list[active].imageUrl}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <Image
              src={list[active].imageUrl}
              alt={list[active].altText || name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-contain"
            />
          </motion.div>
        </AnimatePresence>
        <button
          onClick={() => setZoom(true)}
          aria-label="Zoomer l'image"
          className="absolute bottom-3 right-3 z-10 flex h-9 w-9 items-center justify-center bg-ink/80 text-chalk hover:text-mustard"
        >
          <ZoomIn size={17} />
        </button>
        {list.length > 1 && (
          <>
            <button onClick={() => step(-1)} aria-label="Image précédente" className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-ink/70 text-chalk hover:text-mustard">
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => step(1)} aria-label="Image suivante" className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-ink/70 text-chalk hover:text-mustard">
              <ChevronRight size={18} />
            </button>
          </>
        )}
        <span className="absolute left-3 top-3 border border-ink bg-paper px-2 py-1 text-[10px] font-bold uppercase text-ink">
          {active + 1} / {list.length}
        </span>
      </div>

      {list.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {list.map((image, index) => (
            <button
              key={image.imageUrl + index}
              onClick={() => setActive(index)}
              aria-label={`Voir l'image ${index + 1}`}
              className={cn("relative h-20 w-16 shrink-0 overflow-hidden border-2 bg-[#e8e6e1]", active === index ? "border-mustard" : "border-line opacity-70 hover:opacity-100")}
            >
              <Image src={image.imageUrl} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {zoom && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoom(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Zoom de l'image produit"
          >
            <button onClick={() => setZoom(false)} aria-label="Fermer le zoom" className="absolute right-5 top-5 text-chalk hover:text-mustard"><X size={28} /></button>
            <div className="relative h-full w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
              <Image src={list[active].imageUrl} alt={list[active].altText || name} fill sizes="100vw" className="object-contain" />
            </div>
            {list.length > 1 && (
              <div className="absolute bottom-6 flex gap-2" onClick={(event) => event.stopPropagation()}>
                <button onClick={() => step(-1)} aria-label="Image précédente" className="btn-outline btn-sm"><ChevronLeft size={14} /></button>
                <button onClick={() => step(1)} aria-label="Image suivante" className="btn-outline btn-sm"><ChevronRight size={14} /></button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
