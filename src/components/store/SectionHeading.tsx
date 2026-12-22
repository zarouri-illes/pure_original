import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { SwooshMark, SparkMark } from "@/components/brand/Marks";
import { ChalkUnderlineAnimated, DrawScribble, SprayDots } from "@/components/brand/ChalkAnimations";

export function SectionHeading({
  eyebrow,
  title,
  text,
  href,
  linkLabel = "VOIR TOUT",
  className,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-8 flex flex-wrap items-end justify-between gap-4", className)}>
      <div className="relative max-w-2xl">
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <div className="relative inline-block">
          <SparkMark className="absolute -left-8 -top-5 h-7 w-7 rotate-12 opacity-80" />
          <h2 className="section-title relative z-[1] inline-block">{title}</h2>
          <ChalkUnderlineAnimated className="absolute -bottom-4 left-0 h-4 w-full opacity-90" />
        </div>
        {text && <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">{text}</p>}
        <DrawScribble className="absolute -bottom-6 right-4 hidden h-8 w-32 opacity-30 sm:block" delay={0.35} />
        <SprayDots className="absolute -right-10 -top-6 hidden h-16 w-16 opacity-50 sm:block" count={5} />
      </div>
      {href && (
        <Link href={href} className="btn-outline">
          {linkLabel} <ChevronRight size={15} />
        </Link>
      )}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-1.5 py-5 text-[11px] uppercase tracking-wider text-muted">
      <Link href="/" className="flex items-center gap-1.5 hover:text-mustard">
        <Home size={13} /> ACCUEIL
      </Link>
      {items.map((item) => (
        <span key={item.label} className="flex items-center gap-1.5">
          <ChevronRight size={12} />
          {item.href ? (
            <Link href={item.href} className="hover:text-mustard">{item.label}</Link>
          ) : (
            <span className="text-chalk">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function EmptyState({
  title,
  text,
  actionHref,
  actionLabel,
}: {
  title: string;
  text: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-line px-6 py-16 text-center">
      <SwooshMark className="h-5 w-32 opacity-70" />
      <h3 className="display mt-4 text-2xl text-chalk">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-muted">{text}</p>
      {actionHref && <Link href={actionHref} className="btn-primary mt-6">{actionLabel}</Link>}
    </div>
  );
}
