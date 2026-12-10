"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { CrownMark, GlobeMark, SwooshMark, SplatterMark, StarBurstMark, ScratchMark, ArrowMark } from "@/components/brand/Marks";

const sprayDots = [
  [10, 20, 5], [18, 38, 2], [28, 12, 3], [44, 30, 4], [60, 14, 2],
  [74, 28, 5], [86, 10, 2], [92, 42, 3], [16, 70, 3], [34, 82, 4],
  [58, 76, 2], [78, 86, 5], [90, 68, 2],
];

export function IntroOverlay() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || sessionStorage.getItem("po-intro-seen")) return;
    setVisible(true);
    sessionStorage.setItem("po-intro-seen", "1");
    const timer = setTimeout(() => setLeaving(true), 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && !leaving && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-grain bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          onClick={() => setLeaving(true)}
        >
          <motion.div initial={{ opacity: 0, scale: 0.6, rotate: -20 }} animate={{ opacity: 0.6, scale: 1, rotate: -8 }} transition={{ duration: 0.5 }} className="absolute left-[8%] top-[12%]">
            <StarBurstMark className="h-24 w-24 text-mustard" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 0.4, x: 0 }} transition={{ delay: 0.15, duration: 0.5 }} className="absolute right-[10%] top-[18%]">
            <ScratchMark className="h-14 w-40 rotate-12 text-chalk" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 0.35, y: 0 }} transition={{ delay: 0.2 }} className="absolute bottom-[15%] left-[12%]">
            <SplatterMark className="h-36 w-36 text-mustard" />
          </motion.div>
          <motion.div initial={{ opacity: 0, rotate: 20 }} animate={{ opacity: 0.5, rotate: 0 }} transition={{ delay: 0.3 }} className="absolute bottom-[18%] right-[8%]">
            <ArrowMark className="h-28 w-24 -rotate-45 text-chalk" />
          </motion.div>

          <svg viewBox="0 0 100 100" className="pointer-events-none absolute h-64 w-64 text-mustard opacity-60" aria-hidden="true">
            {sprayDots.map(([cx, cy, r], index) => (
              <motion.circle
                key={index}
                cx={cx}
                cy={cy}
                r={r}
                fill="currentColor"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.9 }}
                transition={{ delay: 0.1 + index * 0.04, type: "spring", stiffness: 300, damping: 16 }}
              />
            ))}
          </svg>

          <motion.div initial={{ scaleX: 0, rotate: -2 }} animate={{ scaleX: 1, rotate: -2 }} transition={{ duration: 0.5, ease: [0.22, 0.8, 0.3, 1] }} className="w-72 origin-left">
            <SwooshMark className="h-5 w-full" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -30, rotate: -18, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, rotate: -6, scale: 1 }}
            transition={{ delay: 0.18, type: "spring", stiffness: 220, damping: 14 }}
            className="relative mt-4"
          >
            <CrownMark className="h-20 w-28" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.86, rotate: 4, y: 20 }}
            animate={{ opacity: 1, scale: 1, rotate: -1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 0.8, 0.3, 1] }}
            className="relative mt-1"
          >
            <motion.div
              className="absolute -inset-8 border-2 border-mustard/30"
              initial={{ scale: 0.8, opacity: 0, rotate: 5 }}
              animate={{ scale: 1, opacity: 1, rotate: -2 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            />
            <Image src="/images/logo.webp" alt="pure_original" width={320} height={320} priority className="relative h-[min(68vw,320px)] w-[min(68vw,320px)] object-contain" />
            <GlobeMark className="absolute -right-10 -top-10 h-28 w-28 opacity-70" />
            <motion.p
              className="absolute -left-10 bottom-6 hand -rotate-12 text-2xl text-chalk sm:-left-20"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9, duration: 0.4 }}
            >
              one of one
            </motion.p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="hand mt-3 text-2xl text-mustard"
          >
            pre-worn &amp; washed — like new.
          </motion.p>

          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.2, duration: 0.5 }} className="mt-3 w-48 origin-center">
            <SwooshMark className="h-3 w-full opacity-70" />
          </motion.div>

          <button onClick={() => setLeaving(true)} className="mt-8 text-[10px] uppercase tracking-[0.2em] text-muted hover:text-chalk">
            Tap to skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
