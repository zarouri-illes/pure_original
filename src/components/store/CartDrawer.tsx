"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { EmptyBagMark } from "@/components/brand/Marks";

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] bg-black/75" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-line bg-charcoal" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 260 }} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Shopping bag">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div><p className="eyebrow text-lg">YOUR BAG</p><h2 className="display text-2xl">0 PIECES</h2></div>
              <button onClick={onClose} aria-label="Close bag" className="text-muted hover:text-chalk"><X size={24} /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-5">
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <EmptyBagMark className="h-36 w-36" />
                <p className="hand mt-4 text-3xl text-mustard">Nothing here yet.</p>
                <p className="mt-1 max-w-xs text-sm text-muted">Your bag is empty. Every piece is pre-worn, washed, and ready to feel brand new.</p>
                <Link href="/shop" onClick={onClose} className="btn-primary mt-6">SHOP NOW</Link>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
