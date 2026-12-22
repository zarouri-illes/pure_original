"use client";

export function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded border border-line bg-charcoal px-3 py-2.5 text-sm text-chalk focus:border-mustard focus:outline-none"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">{label}</label>
      <textarea
        rows={rows}
        className="w-full resize-y rounded border border-line bg-charcoal px-3 py-2.5 text-sm text-chalk focus:border-mustard focus:outline-none"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full border transition-colors ${checked ? "border-mustard bg-mustard" : "border-line bg-surface"}`}
      >
        <span className={`absolute top-0.5 h-4 w-4 rounded-full transition-all ${checked ? "left-[22px] bg-ink" : "left-1 bg-muted"}`} />
      </button>
      <span className="text-sm font-bold uppercase tracking-wider text-chalk/80">{label}</span>
    </label>
  );
}

export function SaveBar({
  saving,
  status,
  label = "Enregistrer",
}: {
  saving: boolean;
  status: { ok: boolean; message: string } | null;
  label?: string;
}) {
  return (
    <div className="sticky bottom-4 z-20 flex flex-col gap-3 rounded border border-line bg-charcoal/95 p-4 shadow-2xl backdrop-blur sm:flex-row sm:items-center sm:justify-between">
      <p className={`text-sm ${status ? (status.ok ? "text-success" : "text-danger") : "text-muted"}`}>
        {status?.message ?? "Les modifications apparaissent immédiatement sur la boutique."}
      </p>
      <button type="submit" disabled={saving} className="btn-primary inline-flex shrink-0 items-center justify-center gap-2 px-5 py-2.5 text-sm disabled:opacity-50">
        {saving ? "Enregistrement…" : label}
      </button>
    </div>
  );
}
