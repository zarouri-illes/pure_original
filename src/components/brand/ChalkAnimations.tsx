"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

const ease = [0.22, 0.8, 0.3, 1] as const;

export function DrawPath({
  path,
  viewBox,
  className,
  strokeWidth = 3,
  delay = 0,
  duration = 0.9,
  filled = false,
  once = true,
}: {
  path: string;
  viewBox: string;
  className?: string;
  strokeWidth?: number;
  delay?: number;
  duration?: number;
  filled?: boolean;
  once?: boolean;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once, margin: "-40px" });
  const reduced = useReducedMotion();
  const animate = inView || Boolean(reduced);

  return (
    <svg ref={ref} viewBox={viewBox} fill="none" className={cn("pointer-events-none", className)} aria-hidden="true">
      <motion.path
        d={path}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={filled ? "currentColor" : "none"}
        initial={{ pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0.7 }}
        animate={animate ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: reduced ? 0 : duration, delay: reduced ? 0 : delay, ease }}
      />
    </svg>
  );
}

const CHALK_UNDERLINE =
  "M3 15c32-8 62-11 92-8 27 3 47 7 74 4 24-3 44-8 68-5-19 8-40 12-64 13-33 2-62-2-92-3-28-1-53 1-78-1Z";

export function ChalkUnderlineAnimated({ className }: { className?: string }) {
  return (
    <DrawPath
      path={CHALK_UNDERLINE}
      viewBox="0 0 240 26"
      strokeWidth={6}
      delay={0.25}
      duration={0.75}
      filled
      className={cn("text-mustard", className)}
    />
  );
}

const SCRIBBLE =
  "M6 36c18-20 31 18 49-2s27 18 45-4 29 18 46-5 28 15 48-8";
const STAR =
  "M60 7l7 30 24-20-12 29 30-6-27 15 23 21-31-8 5 30-19-25-16 27-2-31-28 13 18-26-29-3 27-12L7 43l30 4L18 18l29 17L60 7Z";
const CIRCLE =
  "M110 12c48-3 88 12 96 42 8 31-30 54-88 58-57 4-104-12-108-42C6 40 48 16 104 13c26-2 50 2 66 11";

export function DrawStar({ className, delay = 0 }: { className?: string; delay?: number }) {
  return <DrawPath path={STAR} viewBox="0 0 120 120" strokeWidth={4} delay={delay} duration={0.7} className={cn("text-mustard", className)} />;
}

export function DrawCircle({ className, delay = 0 }: { className?: string; delay?: number }) {
  return <DrawPath path={CIRCLE} viewBox="0 0 220 120" strokeWidth={3} delay={delay} duration={1} className={cn("text-mustard", className)} />;
}

export function DrawScribble({ className, delay = 0 }: { className?: string; delay?: number }) {
  return <DrawPath path={SCRIBBLE} viewBox="0 0 200 60" strokeWidth={3} delay={delay} duration={0.9} className={cn("text-mustard", className)} />;
}

const ARROW_LOOP =
  "M18 122C4 78 32 30 82 22c40-7 76 14 80 48 3 26-18 44-45 43-22-1-37-16-35-34 2-16 16-27 32-25M106 46l12 8-10 10";
const CROWN =
  "M9 78c8 2 15 2 23 0M16 70l-5-42 28 24 16-40 18 37 27-28-2 45c10 4 18 5 28 4-9 9-21 13-35 13H40c-11 0-18-4-24-13ZM39 76c18 4 40 4 58-1";

export function DrawArrowLoop({ className, delay = 0 }: { className?: string; delay?: number }) {
  return <DrawPath path={ARROW_LOOP} viewBox="0 0 180 150" strokeWidth={3.5} delay={delay} duration={1.1} className={cn("text-chalk", className)} />;
}

export function DrawCrown({ className, delay = 0 }: { className?: string; delay?: number }) {
  return <DrawPath path={CROWN} viewBox="0 0 140 100" strokeWidth={6} delay={delay} duration={0.9} className={cn("text-mustard", className)} />;
}

export function DrawScratches({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <DrawPath
      path="M6 56L34 12M22 60L50 16M38 58L66 14M58 60L86 18M78 56L104 14M100 58L126 18M122 56L148 16M140 58L156 32"
      viewBox="0 0 160 70"
      strokeWidth={3}
      delay={delay}
      duration={0.6}
      className={cn("text-chalk", className)}
    />
  );
}

export function SprayDots({
  className,
  count = 9,
  color = "text-mustard",
}: {
  className?: string;
  count?: number;
  color?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  const positions = [
    [12, 18, 5], [38, 8, 2], [66, 22, 3], [88, 6, 4], [24, 48, 3],
    [52, 62, 5], [78, 52, 2], [94, 74, 4], [8, 78, 2], [42, 88, 3],
  ];

  return (
    <div ref={ref} className={cn("pointer-events-none", color, className)} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="h-full w-full fill-current">
        {positions.slice(0, count).map(([cx, cy, r], index) => (
          <motion.circle
            key={index}
            cx={cx}
            cy={cy}
            r={r}
            initial={{ scale: reduced ? 1 : 0, opacity: reduced ? 0.8 : 0 }}
            animate={inView || reduced ? { scale: 1, opacity: 0.9 } : undefined}
            transition={{ type: "spring", stiffness: 260, damping: 14, delay: reduced ? 0 : 0.1 + index * 0.06 }}
          />
        ))}
      </svg>
    </div>
  );
}

export function GraffitiCluster({
  className,
  variant = "burst",
}: {
  className?: string;
  variant?: "burst" | "scratch" | "spray";
}) {
  return (
    <div className={cn("pointer-events-none absolute", className)} aria-hidden="true">
      {variant === "burst" && (
        <>
          <DrawStar className="absolute left-0 top-0 h-16 w-16 -rotate-12 opacity-80" />
          <DrawScratches className="absolute left-14 top-12 h-12 w-28 rotate-12 opacity-50" delay={0.18} />
          <SprayDots className="absolute -left-6 top-24 h-20 w-20" count={7} />
        </>
      )}
      {variant === "scratch" && (
        <>
          <DrawScratches className="absolute left-0 top-0 h-16 w-36 opacity-60" />
          <DrawScribble className="absolute left-6 top-14 h-10 w-32 -rotate-6 opacity-70" delay={0.2} />
        </>
      )}
      {variant === "spray" && (
        <>
          <SprayDots className="absolute left-0 top-0 h-28 w-28" count={10} />
          <DrawStar className="absolute left-16 top-10 h-10 w-10 rotate-45 opacity-60" delay={0.2} />
        </>
      )}
    </div>
  );
}

export function ParallaxMark({
  children,
  className,
  distance = 28,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <motion.div ref={ref} style={reduced ? undefined : { y }} className={cn("pointer-events-none", className)} aria-hidden="true">
      {children}
    </motion.div>
  );
}

export function ChalkProgress() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  return (
    <motion.div
      className="fixed left-0 top-0 z-[110] h-[3px] w-full origin-left bg-mustard"
      style={{ scaleX: scrollYProgress, opacity: reduced ? 0.6 : 1 }}
      aria-hidden="true"
    />
  );
}

export function RevealTag({
  children,
  className,
  rotate = -7,
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: -22, rotate: rotate - 8, scale: 0.9 }}
      animate={inView || reduced ? { opacity: 1, y: 0, rotate, scale: 1 } : undefined}
      transition={{ type: "spring", stiffness: 220, damping: 18, delay: reduced ? 0 : 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PaintDripReveal({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  return (
    <div ref={ref} className={cn("pointer-events-none text-mustard", className)} aria-hidden="true">
      <motion.div
        className="h-full w-full"
        style={{ transformOrigin: "top" }}
        initial={{ scaleY: reduced ? 1 : 0 }}
        animate={inView || reduced ? { scaleY: 1 } : undefined}
        transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0.2, ease }}
      >
        <svg viewBox="0 0 240 90" className="h-full w-full fill-current">
          <path d="M0 0h240v14c-18 4-28 22-26 46 1 15-7 25-15 23-7-2-6-12-5-24 2-22-8-38-25-40-17-2-26 14-25 34 1 14-6 22-13 20-6-2-5-11-4-21 2-20-10-32-27-32C73 20 62 35 64 55c1 12-5 19-11 17-5-2-4-9-3-17 2-16-9-27-25-27C9 28 1 36 0 48V0Z" />
          <circle cx="196" cy="80" r="4" />
          <circle cx="148" cy="82" r="2.5" />
        </svg>
      </motion.div>
    </div>
  );
}
