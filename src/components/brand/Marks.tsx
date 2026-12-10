import { cn } from "@/lib/utils";

type MarkProps = { className?: string; strokeWidth?: number };

export function CrownMark({ className, strokeWidth = 7 }: MarkProps) {
  return (
    <svg viewBox="0 0 140 100" fill="none" className={cn("text-mustard", className)} aria-hidden="true">
      <path
        d="M9 78c8 2 15 2 23 0M16 70l-5-42 28 24 16-40 18 37 27-28-2 45c10 4 18 5 28 4-9 9-21 13-35 13H40c-11 0-18-4-24-13Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M39 76c18 4 40 4 58-1" stroke="currentColor" strokeWidth={strokeWidth - 2} strokeLinecap="round" />
    </svg>
  );
}

export function GlobeMark({ className, strokeWidth = 2.4 }: MarkProps) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={cn("text-chalk", className)} aria-hidden="true">
      <circle cx="100" cy="100" r="78" stroke="currentColor" strokeWidth={strokeWidth} />
      <ellipse cx="100" cy="100" rx="34" ry="78" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M23 100h154" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M31 58c42 18 96 18 138 0M31 142c42-18 96-18 138 0" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M100 22c-14 22-14 134 0 156M100 22c14 22 14 134 0 156" stroke="currentColor" strokeWidth={strokeWidth - 0.8} />
    </svg>
  );
}

export function ArrowMark({ className, strokeWidth = 5 }: MarkProps) {
  return (
    <svg viewBox="0 0 120 140" fill="none" className={cn("text-chalk", className)} aria-hidden="true">
      <path
        d="M14 130C22 94 46 66 82 34"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path d="M50 34h35v35" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SplatterMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={cn("text-mustard", className)} fill="currentColor" aria-hidden="true">
      <circle cx="30" cy="34" r="5" />
      <circle cx="58" cy="18" r="2.5" />
      <circle cx="14" cy="72" r="3" />
      <circle cx="122" cy="30" r="6" />
      <circle cx="144" cy="56" r="2.5" />
      <circle cx="110" cy="10" r="2" />
      <circle cx="52" cy="132" r="4" />
      <circle cx="86" cy="146" r="2.5" />
      <circle cx="132" cy="128" r="5" />
      <circle cx="148" cy="100" r="2" />
      <path d="M18 96c8-6 16-4 18 4 2 9-5 16-12 13-8-3-12-12-6-17Z" />
      <path d="M118 76c7-5 14-2 14 6 0 7-8 12-14 8-5-4-5-11 0-14Z" />
    </svg>
  );
}

export function SwooshMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 28" fill="none" className={cn("text-mustard", className)} aria-hidden="true">
      <path
        d="M4 18c46-12 110-14 170-11 22 1 40 4 61 9-24 4-46 6-72 5-58-2-111-3-159-3Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function TapeMark({ className }: { className?: string }) {
  return <div className={cn("tape absolute", className)} aria-hidden="true" />;
}

export function StampMark({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        "display inline-block rotate-[-6deg] border-2 border-mustard px-3 py-1 text-xs tracking-widest text-mustard",
        className,
      )}
    >
      {label}
    </span>
  );
}

export function StarBurstMark({ className, strokeWidth = 4 }: MarkProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={cn("text-mustard", className)} aria-hidden="true">
      <path
        d="M60 7l7 30 24-20-12 29 30-6-27 15 23 21-31-8 5 30-19-25-16 27-2-31-28 13 18-26-29-3 27-12L7 43l30 4L18 18l29 17L60 7Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SprayCanMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 160" fill="none" className={cn("text-chalk", className)} aria-hidden="true">
      <path d="M39 44h42v94a8 8 0 0 1-8 8H47a8 8 0 0 1-8-8V44Z" stroke="currentColor" strokeWidth="4" />
      <path d="M45 24h30v20H45zM52 14h16v10H52z" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      <path d="M47 70h26M47 88h26M47 106h26" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <path d="M84 18c10 3 18 10 21 20M88 28c5 2 9 6 11 11" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="108" cy="46" r="3" fill="currentColor" />
      <circle cx="100" cy="60" r="2" fill="currentColor" />
      <circle cx="112" cy="68" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function ScratchMark({ className, strokeWidth = 3 }: MarkProps) {
  return (
    <svg viewBox="0 0 160 70" fill="none" className={cn("text-chalk", className)} aria-hidden="true">
      <path d="M6 56L34 12M22 60L50 16M38 58L66 14M58 60L86 18M78 56L104 14M100 58L126 18M122 56L148 16M140 58L156 32" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M12 66h132" stroke="currentColor" strokeWidth={strokeWidth - 1} strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

export function ScribbleMark({ className, strokeWidth = 3 }: MarkProps) {
  return (
    <svg viewBox="0 0 200 80" fill="none" className={cn("text-mustard", className)} aria-hidden="true">
      <path
        d="M8 46c22-25 40 22 62-3s34 23 56-4 35 20 66-6"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path d="M18 62c26-8 44-9 70-4s50 4 94-8" stroke="currentColor" strokeWidth={strokeWidth - 1.4} strokeLinecap="round" opacity="0.75" />
    </svg>
  );
}

export function ChalkCircleMark({ className, strokeWidth = 3 }: MarkProps) {
  return (
    <svg viewBox="0 0 220 120" fill="none" className={cn("text-mustard", className)} aria-hidden="true">
      <path
        d="M110 12c48-3 88 12 96 42 8 31-30 54-88 58-57 4-104-12-108-42C6 40 48 16 104 13c26-2 50 2 66 11"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PaintDripMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 90" className={cn("text-mustard", className)} fill="currentColor" aria-hidden="true">
      <path d="M0 0h240v14c-18 4-28 22-26 46 1 15-7 25-15 23-7-2-6-12-5-24 2-22-8-38-25-40-17-2-26 14-25 34 1 14-6 22-13 20-6-2-5-11-4-21 2-20-10-32-27-32C73 20 62 35 64 55c1 12-5 19-11 17-5-2-4-9-3-17 2-16-9-27-25-27C9 28 1 36 0 48V0Z" />
      <circle cx="196" cy="80" r="4" />
      <circle cx="148" cy="82" r="2.5" />
    </svg>
  );
}

export function SparkMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" fill="none" className={cn("text-chalk", className)} aria-hidden="true">
      <path d="M30 4c1 14 4 22 26 26-22 4-25 12-26 26-1-14-4-22-26-26 22-4 25-12 26-26Z" fill="currentColor" />
      <circle cx="52" cy="8" r="2.5" fill="currentColor" />
      <circle cx="8" cy="50" r="2" fill="currentColor" />
    </svg>
  );
}

export function XMark({ className, strokeWidth = 4 }: MarkProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={cn("text-danger", className)} aria-hidden="true">
      <path d="M12 10c14 16 38 42 56 60M66 12C52 28 28 54 12 70" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

export function LightningMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 130" fill="none" className={cn("text-mustard", className)} aria-hidden="true">
      <path d="M52 4L14 70h28l-10 56 46-76H48L52 4Z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowLoopMark({ className, strokeWidth = 3.5 }: MarkProps) {
  return (
    <svg viewBox="0 0 180 150" fill="none" className={cn("text-chalk", className)} aria-hidden="true">
      <path d="M18 122C4 78 32 30 82 22c40-7 76 14 80 48 3 26-18 44-45 43-22-1-37-16-35-34 2-16 16-27 32-25" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M106 46l12 8-10 10" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CrumpledTapeMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 70" className={cn("text-chalk/50", className)} fill="none" aria-hidden="true">
      <path d="M4 14l38-8 96 5 36 12-8 26-44 9-92-6-26-10L4 14Z" fill="currentColor" opacity="0.35" />
      <path d="M18 20l28 24M52 14l30 32M88 18l28 26M124 16l24 24" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
    </svg>
  );
}

export function RippedCornerMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={cn("text-mustard", className)} fill="currentColor" aria-hidden="true">
      <path d="M0 0h160L96 22l28 18-44 12 22 26-56-8-14 32-8-46L0 54V0Z" />
    </svg>
  );
}

export function HandTagMark({ label, className }: { label: string; className?: string }) {
  return (
    <span className={cn("yellow-strip inline-block px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-ink", className)}>
      {label}
    </span>
  );
}

export function EmptyBagMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 180" fill="none" className={cn("text-muted", className)} aria-hidden="true">
      <path d="M40 62h100l-9 96H49L40 62Z" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      <path d="M68 70V50c0-18 11-28 22-28s22 10 22 28v20" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="7 8" />
      <path d="M62 100l56 24M118 100l-56 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      <path d="M22 42l14 6M146 30l-6 14M28 132l14-6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
