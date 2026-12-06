import { cn } from "@/lib/utils";

export function AdminPageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow text-lg">{eyebrow}</p>
        <h1 className="display mt-1 text-4xl sm:text-5xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-sm text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  tone = "default",
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "default" | "yellow" | "danger" | "success";
}) {
  return (
    <div className="surface-card relative overflow-hidden p-5">
      <div className="pointer-events-none absolute -right-4 -top-5 h-20 w-20 rotate-12 border border-line/50" />
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{label}</p>
      <p className={cn("display mt-3 text-3xl", tone === "yellow" ? "text-mustard" : tone === "danger" ? "text-danger" : tone === "success" ? "text-success" : "text-chalk")}>
        {value}
      </p>
      {hint && <p className="mt-2 text-[11px] text-muted">{hint}</p>}
    </div>
  );
}

export function Panel({
  title,
  subtitle,
  action,
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("surface-card p-5 sm:p-6", className)}>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="display text-lg text-chalk">{title}</h2>
          {subtitle && <p className="mt-1 text-xs text-muted">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function BarList({
  items,
  formatter,
}: {
  items: { label: string; value: number }[];
  formatter?: (value: number) => string;
}) {
  const max = Math.max(...items.map((item) => item.value), 1);
  if (!items.length) return <p className="py-6 text-center text-sm text-muted">No data yet.</p>;
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.label}>
          <div className="mb-1 flex justify-between gap-3 text-xs">
            <span className="truncate text-chalk">{item.label}</span>
            <span className="shrink-0 font-semibold text-mustard">{formatter ? formatter(item.value) : item.value}</span>
          </div>
          <div className="h-2 w-full bg-surface">
            <div className="h-full bg-mustard transition-all" style={{ width: `${Math.max(2, (item.value / max) * 100)}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyPanel({ text }: { text: string }) {
  return <div className="border border-dashed border-line px-4 py-10 text-center text-sm text-muted">{text}</div>;
}

export function StatusBadge({ value }: { value: string }) {
  const colors: Record<string, string> = {
    PUBLISHED: "border-success/50 text-success",
    DRAFT: "border-line text-muted",
    ARCHIVED: "border-muted/40 text-muted",
    PENDING: "border-mustard/50 text-mustard",
    CONFIRMED: "border-mustard/50 text-mustard",
    PROCESSING: "border-mustard/50 text-mustard",
    READY: "border-mustard/50 text-mustard",
    SHIPPED: "border-success/50 text-success",
    DELIVERED: "border-success/50 text-success",
    CANCELLED: "border-danger/50 text-danger",
    RETURNED: "border-danger/50 text-danger",
    PAID: "border-success/50 text-success",
    FAILED: "border-danger/50 text-danger",
    REFUNDED: "border-danger/50 text-danger",
    NEW: "border-mustard/50 text-mustard",
    READ: "border-line text-muted",
  };
  return (
    <span className={cn("inline-block border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider", colors[value] ?? "border-line text-muted")}>
      {value.replace("_", " ")}
    </span>
  );
}
