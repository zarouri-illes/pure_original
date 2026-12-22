"use client";

import { useEffect, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, Search, ChevronDown, Check } from "lucide-react";
import { cn, formatMoney } from "@/lib/utils";
import { SIZES, CONDITION_LABELS } from "@/lib/constants";

type Facet = { name: string; slug: string };
type BrandFacet = { name: string; count: number };
type Facets = { conditions: string[]; colors: string[]; brands: BrandFacet[]; minPrice: number; maxPrice: number };

export function CatalogueControls({
  categories,
  facets,
  resultCount,
}: {
  categories: Facet[];
  facets: Facets;
  resultCount: number;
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

  useEffect(() => {
    if (search === (params.get("q") ?? "")) return;
    const timer = setTimeout(() => update("q", search.trim() || null), 350);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const activeChips: { label: string; key: string; value: string | null }[] = [];
  if (current("q")) activeChips.push({ label: `“${current("q")}”`, key: "q", value: null });
  if (current("category")) {
    const category = categories.find((item) => item.slug === current("category"));
    activeChips.push({ label: category?.name ?? current("category"), key: "category", value: null });
  }
  for (const size of list("sizes")) activeChips.push({ label: `Taille ${size}`, key: "sizes", value: size });
  for (const condition of list("condition")) activeChips.push({ label: CONDITION_LABELS[condition] ?? condition, key: "condition", value: condition });
  for (const color of list("color")) activeChips.push({ label: color, key: "color", value: color });
  for (const brand of list("brand")) activeChips.push({ label: brand, key: "brand", value: brand });
  if (current("min") || current("max")) {
    activeChips.push({
      label: `${formatMoney(Number(current("min") || facets.minPrice))} – ${formatMoney(Number(current("max") || facets.maxPrice))}`,
      key: "price",
      value: null,
    });
  }
  if (current("inStock") === "true") activeChips.push({ label: "En stock", key: "inStock", value: null });

  const sortOptions = [
    { value: "featured", label: "Sélection" },
    { value: "newest", label: "Nouveautés" },
    { value: "price-asc", label: "Prix : croissant" },
    { value: "price-desc", label: "Prix : décroissant" },
    { value: "name", label: "Nom A–Z" },
  ];

  const controls = (
    <div className="space-y-6">
      <div>
        <label className="field-label" htmlFor="catalogue-search">Rechercher dans le catalogue</label>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            id="catalogue-search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Nom, marque, mot-clé…"
            className="field pl-9"
          />
        </div>
      </div>

      {facets.brands.length > 0 && (
        <FilterGroup title="Marque">
          <div className="space-y-1.5">
            {facets.brands.map((brand) => (
              <button
                key={brand.name}
                onClick={() => toggle("brand", brand.name)}
                className={cn(
                  "flex w-full items-center justify-between text-left text-sm py-1",
                  list("brand").includes(brand.name) ? "text-mustard" : "text-muted hover:text-chalk",
                )}
              >
                <span>{brand.name}</span>
                <span className="flex items-center gap-2 text-[10px] uppercase tracking-wider">
                  {brand.count}
                  {list("brand").includes(brand.name) && <Check size={14} />}
                </span>
              </button>
            ))}
          </div>
        </FilterGroup>
      )}

      <FilterGroup title="Catégorie">
        <div className="space-y-1.5">
          <button onClick={() => update("category", null)} className={cn("flex w-full items-center justify-between text-left text-sm py-1", !current("category") ? "text-mustard" : "text-muted hover:text-chalk")}>
            Toutes les catégories {!current("category") && <Check size={14} />}
          </button>
          {categories.map((category) => (
            <button
              key={category.slug}
              onClick={() => update("category", current("category") === category.slug ? null : category.slug)}
              className={cn("flex w-full items-center justify-between text-left text-sm py-1", current("category") === category.slug ? "text-mustard" : "text-muted hover:text-chalk")}
            >
              {category.name} {current("category") === category.slug && <Check size={14} />}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Taille">
        <div className="flex flex-wrap gap-1.5">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => toggle("sizes", size)}
              className={cn("chip", list("sizes").includes(size) && "chip-active")}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Prix">
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            defaultValue={current("min") || ""}
            key={`min-${current("min")}`}
            onBlur={(event) => update("min", event.target.value || null)}
            placeholder={String(facets.minPrice / 100)}
            className="field px-2 py-2 text-xs"
            aria-label="Prix minimum"
          />
          <span className="text-muted">–</span>
          <input
            type="number"
            min={0}
            defaultValue={current("max") || ""}
            key={`max-${current("max")}`}
            onBlur={(event) => update("max", event.target.value || null)}
            placeholder={String(facets.maxPrice / 100)}
            className="field px-2 py-2 text-xs"
            aria-label="Prix maximum"
          />
        </div>
        <p className="mt-2 text-[10px] text-muted">Valeurs en {formatMoney(0).split(" ").pop()}</p>
      </FilterGroup>

      <FilterGroup title="Disponibilité">
        <label className="flex cursor-pointer items-center gap-3 text-sm text-muted">
          <input
            type="checkbox"
            checked={current("inStock") === "true"}
            onChange={(event) => update("inStock", event.target.checked ? "true" : null)}
            className="h-4 w-4 accent-[#F5B900]"
          />
          En stock uniquement
        </label>
      </FilterGroup>

      {facets.conditions.length > 0 && (
        <FilterGroup title="État">
          <div className="space-y-1.5">
            {facets.conditions.map((condition) => (
              <label key={condition} className="flex cursor-pointer items-center gap-3 text-sm text-muted hover:text-chalk">
                <input type="checkbox" checked={list("condition").includes(condition)} onChange={() => toggle("condition", condition)} className="h-4 w-4 accent-[#F5B900]" />
                {CONDITION_LABELS[condition] ?? condition}
              </label>
            ))}
          </div>
        </FilterGroup>
      )}

      {facets.colors.length > 0 && (
        <FilterGroup title="Couleur">
          <div className="flex flex-wrap gap-1.5">
            {facets.colors.map((color) => (
              <button key={color} onClick={() => toggle("color", color)} className={cn("chip", list("color").includes(color) && "chip-active")}>{color}</button>
            ))}
          </div>
        </FilterGroup>
      )}

    </div>
  );

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-line py-4 lg:col-span-2">
        <div className="flex items-center gap-3">
          <button onClick={() => setMobileOpen(true)} className="btn-outline btn-sm lg:hidden">
            <SlidersHorizontal size={14} /> FILTRES
          </button>
          <p className={cn("text-xs uppercase tracking-wider text-muted", pending && "opacity-50")}>
            {resultCount} {resultCount > 1 ? "pièces" : "pièce"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-[11px] uppercase tracking-wider text-muted">Trier</label>
          <div className="relative">
            <select
              id="sort"
              value={current("sort") || "featured"}
              onChange={(event) => update("sort", event.target.value === "featured" ? null : event.target.value)}
              className="appearance-none border border-line bg-charcoal py-2 pl-3 pr-9 text-xs text-chalk focus:border-mustard focus:outline-none"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-muted" />
          </div>
        </div>
      </div>

      {activeChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 py-4 lg:col-span-2">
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
              className="chip chip-active hover:opacity-80"
            >
              {chip.label} <X size={12} />
            </button>
          ))}
          <button
            onClick={() => startTransition(() => router.push(pathname, { scroll: false }))}
            className="text-[11px] uppercase tracking-wider text-muted underline underline-offset-4 hover:text-danger"
          >
            Tout effacer
          </button>
        </div>
      )}

      <aside className="sticky top-24 hidden max-h-[calc(100vh-8rem)] overflow-y-auto border border-line bg-charcoal p-5 lg:block">
        <div className="mb-5 flex items-center justify-between border-b border-line pb-4">
          <h2 className="display text-xl text-chalk">FILTRES</h2>
          <SlidersHorizontal size={16} className="text-mustard" />
        </div>
        {controls}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-[90] bg-black/80 lg:hidden" onClick={() => setMobileOpen(false)}>
          <div className="absolute bottom-0 max-h-[85vh] w-full overflow-y-auto border-t border-line bg-charcoal p-6" onClick={(event) => event.stopPropagation()}>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="display text-2xl">FILTRES</h2>
              <button onClick={() => setMobileOpen(false)} aria-label="Fermer les filtres"><X size={24} /></button>
            </div>
            {controls}
            <button onClick={() => setMobileOpen(false)} className="btn-primary mt-8 w-full">AFFICHER {resultCount} PIÈCES</button>
          </div>
        </div>
      )}
    </>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-t border-line pt-4">
      <button onClick={() => setOpen((value) => !value)} className="flex w-full items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-chalk">
        {title}
        <ChevronDown size={14} className={cn("text-muted transition-transform", !open && "-rotate-90")} />
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  );
}
