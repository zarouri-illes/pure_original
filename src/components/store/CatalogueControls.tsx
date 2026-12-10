"use client";

import { useEffect, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, Search, ChevronDown, Check, RotateCcw } from "lucide-react";
import { cn, formatMoney } from "@/lib/utils";
import { SIZES } from "@/lib/constants";

type Facet = { name: string; slug: string; count?: number };
type Facets = { conditions: string[]; colors: string[]; brands: string[]; minPrice: number; maxPrice: number };

const CONDITION_LABELS: Record<string, string> = {
  LIKE_NEW: "Like new",
  GOOD: "Good",
  VINTAGE: "Vintage",
};

export function CatalogueControls({
  categories,
  facets,
  resultCount,
  children,
}: {
  categories: Facet[];
  facets: Facets;
  resultCount: number;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState(params.get("q") ?? "");

  useEffect(() => {
    setSearch(params.get("q") ?? "");
  }, [params]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const current = (key: string) => params.get(key) ?? "";
  const list = (key: string) => (current(key) ? current(key).split(",").filter(Boolean) : []);

  function update(key: string, value: string | null) {
    const next = new URLSearchParams(params.toString());
    if (value === null || value === "" || value === "false") next.delete(key);
    else next.set(key, value);
    next.delete("page");
    startTransition(() => router.push(`${pathname}?${next.toString()}`, { scroll: false }));
  }

  function toggle(key: string, value: string) {
    const values = list(key);
    const next = values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
    update(key, next.length ? next.join(",") : null);
  }

  function clearAll() {
    startTransition(() => router.push(pathname, { scroll: false }));
  }

  useEffect(() => {
    if (search === (params.get("q") ?? "")) return;
    const timer = setTimeout(() => update("q", search.trim() || null), 350);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const minCents = current("min") ? Number(current("min")) * 100 : facets.minPrice;
  const maxCents = current("max") ? Number(current("max")) * 100 : facets.maxPrice;

  const activeChips: { label: string; key: string; value: string | null }[] = [];
  if (current("q")) activeChips.push({ label: `“${current("q")}”`, key: "q", value: null });
  if (current("category")) {
    const category = categories.find((item) => item.slug === current("category"));
    activeChips.push({ label: category?.name ?? current("category"), key: "category", value: null });
  }
  for (const size of list("sizes")) activeChips.push({ label: `Size ${size}`, key: "sizes", value: size });
  for (const condition of list("condition")) activeChips.push({ label: CONDITION_LABELS[condition] ?? condition, key: "condition", value: condition });
  for (const color of list("color")) activeChips.push({ label: color, key: "color", value: color });
  for (const brand of list("brand")) activeChips.push({ label: brand, key: "brand", value: brand });
  if (current("min") || current("max")) {
    activeChips.push({
      label: `${formatMoney(minCents)} – ${formatMoney(maxCents)}`,
      key: "price",
      value: null,
    });
  }
  if (current("inStock") === "true") activeChips.push({ label: "In stock", key: "inStock", value: null });

  const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "newest", label: "Newest" },
    { value: "price-asc", label: "Price: low to high" },
    { value: "price-desc", label: "Price: high to low" },
    { value: "name", label: "Name A–Z" },
  ];

  const clearButton = (
    <button
      onClick={clearAll}
      className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted underline decoration-mustard underline-offset-4 transition-colors hover:text-danger"
    >
      <RotateCcw size={12} /> Clear all
    </button>
  );

  const filterPanel = (
    <div className="space-y-7">
      <div>
        <label className="field-label" htmlFor="catalogue-search">Search the rack</label>
        <div className="relative">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            id="catalogue-search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Name, brand, keyword…"
            className="field pl-9 pr-9"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted transition-colors hover:text-chalk"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <FilterGroup title="Category" selected={current("category") ? 1 : 0}>
        <div className="space-y-1">
          <button
            onClick={() => update("category", null)}
            aria-pressed={!current("category")}
            className={cn(
              "flex w-full items-center justify-between px-2.5 py-2 text-left text-sm transition-colors",
              !current("category") ? "bg-mustard font-bold text-ink" : "text-muted hover:bg-surface hover:text-chalk",
            )}
          >
            <span>All categories</span>
            {!current("category") && <Check size={14} />}
          </button>
          {categories.map((category) => {
            const active = current("category") === category.slug;
            return (
              <button
                key={category.slug}
                onClick={() => update("category", active ? null : category.slug)}
                aria-pressed={active}
                className={cn(
                  "flex w-full items-center justify-between px-2.5 py-2 text-left text-sm transition-colors",
                  active ? "bg-mustard font-bold text-ink" : "text-muted hover:bg-surface hover:text-chalk",
                )}
              >
                <span>{category.name}</span>
                <span className="flex items-center gap-2">
                  {typeof category.count === "number" && (
                    <span className={cn("text-[10px] font-bold uppercase tracking-wider", active ? "text-ink/60" : "text-muted/60")}>{category.count}</span>
                  )}
                  {active && <Check size={14} />}
                </span>
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Size" selected={list("sizes").length}>
        <div className="flex flex-wrap gap-1.5">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => toggle("sizes", size)}
              aria-pressed={list("sizes").includes(size)}
              className={cn("chip min-w-11 justify-center px-3 py-1.5 text-[11px]", list("sizes").includes(size) && "chip-active")}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Price" selected={current("min") || current("max") ? 1 : 0}>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            defaultValue={current("min") || ""}
            key={`min-${current("min")}`}
            onBlur={(event) => update("min", event.target.value || null)}
            onKeyDown={(event) => { if (event.key === "Enter") update("min", (event.target as HTMLInputElement).value || null); }}
            placeholder={String(Math.round(facets.minPrice / 100))}
            className="field min-w-0 px-2.5 py-2 text-xs"
            aria-label="Minimum price"
          />
          <span className="shrink-0 text-muted">–</span>
          <input
            type="number"
            min={0}
            defaultValue={current("max") || ""}
            key={`max-${current("max")}`}
            onBlur={(event) => update("max", event.target.value || null)}
            onKeyDown={(event) => { if (event.key === "Enter") update("max", (event.target as HTMLInputElement).value || null); }}
            placeholder={String(Math.round(facets.maxPrice / 100))}
            className="field min-w-0 px-2.5 py-2 text-xs"
            aria-label="Maximum price"
          />
        </div>
        <p className="mt-2 text-[10px] uppercase tracking-wider text-muted">Prices in DZD</p>
      </FilterGroup>

      <FilterGroup title="Availability" selected={current("inStock") === "true" ? 1 : 0}>
        <button
          type="button"
          role="switch"
          aria-checked={current("inStock") === "true"}
          onClick={() => update("inStock", current("inStock") === "true" ? null : "true")}
          className="flex w-full items-center gap-3 text-left"
        >
          <span className={cn(
            "relative h-6 w-11 shrink-0 rounded-full border transition-colors",
            current("inStock") === "true" ? "border-mustard bg-mustard" : "border-line bg-surface",
          )}>
            <span className={cn(
              "absolute top-0.5 h-4 w-4 rounded-full transition-all",
              current("inStock") === "true" ? "left-[22px] bg-ink" : "left-1 bg-muted",
            )} />
          </span>
          <span className="text-sm text-muted">In stock only</span>
        </button>
        <p className="mt-2 text-[11px] leading-relaxed text-muted/70">Hide sold-out pieces. Most items are one of one.</p>
      </FilterGroup>

      {facets.conditions.length > 0 && (
        <FilterGroup title="Condition" selected={list("condition").length}>
          <div className="space-y-2.5">
            {facets.conditions.map((condition) => (
              <label key={condition} className="flex cursor-pointer items-center gap-3 text-sm text-muted transition-colors hover:text-chalk">
                <input type="checkbox" checked={list("condition").includes(condition)} onChange={() => toggle("condition", condition)} className="h-4 w-4 shrink-0 accent-[#F5B900]" />
                <span>{CONDITION_LABELS[condition] ?? condition}</span>
                <span className="text-[10px] uppercase tracking-wider text-muted/60">pre-worn &amp; washed</span>
              </label>
            ))}
          </div>
        </FilterGroup>
      )}

      {facets.colors.length > 0 && (
        <FilterGroup title="Colour" selected={list("color").length}>
          <div className="flex flex-wrap gap-1.5">
            {facets.colors.map((color) => (
              <button key={color} onClick={() => toggle("color", color)} aria-pressed={list("color").includes(color)} className={cn("chip px-3 py-1.5 text-[11px]", list("color").includes(color) && "chip-active")}>{color}</button>
            ))}
          </div>
        </FilterGroup>
      )}

      {facets.brands.length > 0 && (
        <FilterGroup title="Brand" selected={list("brand").length}>
          <div className="flex flex-wrap gap-1.5">
            {facets.brands.map((brand) => (
              <button key={brand} onClick={() => toggle("brand", brand)} aria-pressed={list("brand").includes(brand)} className={cn("chip px-3 py-1.5 text-[11px]", list("brand").includes(brand) && "chip-active")}>{brand}</button>
            ))}
          </div>
        </FilterGroup>
      )}
    </div>
  );

  return (
    <>
      {/* Toolbar */}
      <div className="sticky top-16 z-40 -mx-4 border-y border-line bg-ink/90 px-4 py-3 backdrop-blur-md sm:top-20 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="btn-outline btn-sm relative lg:hidden">
              <SlidersHorizontal size={14} /> Filters
              {activeChips.length > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-mustard px-1 text-[9px] font-black text-ink">{activeChips.length}</span>
              )}
            </button>
            <p className={cn("text-xs uppercase tracking-wider text-muted transition-opacity", pending && "opacity-50")} aria-live="polite">
              <span className="font-bold text-chalk">{resultCount}</span> {resultCount === 1 ? "piece" : "pieces"} found
            </p>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="hidden text-[11px] font-bold uppercase tracking-wider text-muted sm:block">Sort</label>
            <div className="relative">
              <select
                id="sort"
                value={current("sort") || "featured"}
                onChange={(event) => update("sort", event.target.value === "featured" ? null : event.target.value)}
                className="appearance-none border border-line bg-charcoal py-2 pl-3 pr-9 text-xs font-semibold text-chalk transition-colors focus:border-mustard focus:outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
              <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted" />
            </div>
          </div>
        </div>

        {activeChips.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-line pt-3">
            <span className="mr-1 text-[10px] font-bold uppercase tracking-wider text-muted">Active</span>
            {activeChips.map((chip, index) => (
              <button
                key={`${chip.label}-${index}`}
                onClick={() => {
                  if (chip.key === "price") {
                    update("min", null);
                    update("max", null);
                  } else {
                    toggle(chip.key, chip.value ?? current(chip.key));
                  }
                }}
                className="chip chip-active py-1.5 hover:opacity-80"
              >
                {chip.label} <X size={12} />
              </button>
            ))}
            {clearButton}
          </div>
        )}
      </div>

      {/* Filter rail + results */}
      <div className="grid items-start gap-8 pt-6 lg:grid-cols-[280px_minmax(0,1fr)] xl:gap-10">
        <aside className="sticky top-36 hidden max-h-[calc(100vh-10rem)] overflow-y-auto border border-line bg-charcoal p-5 lg:block" aria-label="Filters">
          <div className="mb-6 flex items-center justify-between border-b border-line pb-4">
            <h2 className="display inline-flex items-center gap-2 text-lg text-chalk">
              <SlidersHorizontal size={16} className="text-mustard" /> Filters
            </h2>
            {activeChips.length > 0 && clearButton}
          </div>
          {filterPanel}
        </aside>

        <div className={cn("min-w-0", pending && "opacity-60")}>{children}</div>
      </div>

      {/* Mobile filter sheet */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[90] bg-black/80 lg:hidden" onClick={() => setMobileOpen(false)}>
          <div className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col border-t-2 border-mustard bg-charcoal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label="Filters">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="display inline-flex items-center gap-2 text-xl">
                <SlidersHorizontal size={17} className="text-mustard" /> Filters
                {activeChips.length > 0 && <span className="text-xs font-bold text-mustard">({activeChips.length} active)</span>}
              </h2>
              <button onClick={() => setMobileOpen(false)} aria-label="Close filters" className="p-1 text-muted transition-colors hover:text-chalk"><X size={24} /></button>
            </div>
            <div className="overflow-y-auto px-5 py-5">{filterPanel}</div>
            <div className="flex gap-3 border-t border-line px-5 py-4">
              <button onClick={clearAll} className="btn-outline flex-1">Clear all</button>
              <button onClick={() => setMobileOpen(false)} className="btn-primary flex-[2]">Show {resultCount} {resultCount === 1 ? "piece" : "pieces"}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function FilterGroup({ title, children, selected = 0 }: { title: string; children: React.ReactNode; selected?: number }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-t border-line pt-4 first:border-t-0 first:pt-0">
      <button onClick={() => setOpen((value) => !value)} aria-expanded={open} className="flex w-full items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-chalk">
        <span className="flex items-center gap-2">
          {title}
          {selected > 0 && <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-mustard px-1 text-[9px] font-black text-ink">{selected}</span>}
        </span>
        <ChevronDown size={14} className={cn("text-muted transition-transform", !open && "-rotate-90")} />
      </button>
      {open && <div className="mt-3.5">{children}</div>}
    </div>
  );
}
