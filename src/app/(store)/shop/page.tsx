import Link from "next/link";
import { ChevronLeft, ChevronRight, Truck, RotateCcw, ShieldCheck, Sparkles, SearchX, ArrowRight } from "lucide-react";
import { getProducts, getFilterFacets, getCategories } from "@/lib/products";
import { Breadcrumbs } from "@/components/store/SectionHeading";
import { ProductCard } from "@/components/store/ProductCard";
import { CatalogueControls } from "@/components/store/CatalogueControls";
import { cn } from "@/lib/utils";
import { SprayDots } from "@/components/brand/ChalkAnimations";
import { SwooshMark } from "@/components/brand/Marks";

export const dynamic = "force-dynamic";
type SearchParams = Record<string, string | string[] | undefined>;
function value(params: SearchParams, key: string) { const raw = params[key]; return typeof raw === "string" ? raw : undefined; }

const PER_PAGE = 12;

export default async function ShopPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const sizes = value(params, "sizes")?.split(",").filter(Boolean);
  const condition = value(params, "condition")?.split(",").filter(Boolean);
  const color = value(params, "color")?.split(",").filter(Boolean);
  const brand = value(params, "brand")?.split(",").filter(Boolean);
  const page = Math.max(1, Number(value(params, "page") ?? 1) || 1);
  const activeCategory = value(params, "category") ?? "";
  const { products, total, pages } = await getProducts({
    search: value(params, "q"), category: activeCategory || undefined, sizes, condition, color, brand,
    minPrice: value(params, "min") !== undefined ? Number(value(params, "min")) * 100 : undefined,
    maxPrice: value(params, "max") !== undefined ? Number(value(params, "max")) * 100 : undefined,
    inStock: value(params, "inStock") === "true", sort: value(params, "sort"), page, perPage: PER_PAGE,
  });
  const [facets, categories] = await Promise.all([getFilterFacets(), getCategories()]);

  const rangeFrom = total === 0 ? 0 : (page - 1) * PER_PAGE + 1;
  const rangeTo = Math.min(page * PER_PAGE, total);

  function hrefWith(overrides: Record<string, string | null>) {
    const next = new URLSearchParams();
    for (const [key, entry] of Object.entries(params)) { if (typeof entry === "string") next.set(key, entry); }
    for (const [key, val] of Object.entries(overrides)) {
      if (val === null) next.delete(key); else next.set(key, val);
    }
    return `/shop?${next.toString()}`;
  }
  function pageHref(target: number) { return hrefWith({ page: String(target) }); }

  const pageList = buildPageList(page, pages);

  const trustItems = [
    { icon: Sparkles, label: "Pre-worn & washed — like new" },
    { icon: Truck, label: "Delivery across Algeria" },
    { icon: RotateCcw, label: "7-day returns" },
    { icon: ShieldCheck, label: "Pay on delivery" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-chalkboard">
        <div className="pointer-events-none absolute inset-0 bg-grain opacity-30" aria-hidden="true" />
        <SprayDots className="absolute -right-6 top-6 h-28 w-28 opacity-40" count={7} />
        <div className="site-container relative pb-8 pt-2">
          <Breadcrumbs items={[{ label: activeCategory ? (categories.find((c) => c.slug === activeCategory)?.name ?? "Category") : "Shop" }]} />
          <div className="flex flex-wrap items-end justify-between gap-6 pb-2">
            <div className="max-w-2xl">
              <p className="eyebrow">the full rack</p>
              <h1 className="display mt-2 text-[clamp(2.6rem,7vw,5rem)] leading-[0.95] text-chalk">SHOP <span className="text-mustard">EVERYTHING</span></h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Every piece is hand-picked, already worn in, and professionally washed — so it feels brand new.
                Most are one-of-one. If you love it, don&apos;t wait.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {trustItems.map(({ icon: Icon, label }) => (
                  <li key={label} className="inline-flex items-center gap-1.5 border border-line bg-charcoal px-3 py-1.5 text-[11px] font-semibold text-chalk/85">
                    <Icon size={13} className="text-mustard" /> {label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="hidden shrink-0 items-stretch gap-6 border border-line bg-charcoal px-6 py-4 sm:flex" aria-hidden="true">
              <div className="text-center">
                <p className="display text-3xl text-mustard">{total}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">pieces now</p>
              </div>
              <div className="w-px bg-line" />
              <div className="text-center">
                <p className="display text-3xl text-chalk">{categories.length}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">categories</p>
              </div>
              <div className="w-px bg-line" />
              <div className="text-center">
                <p className="display text-3xl text-chalk">1<span className="text-mustard">of</span>1</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">no repeats</p>
              </div>
            </div>
          </div>

          {/* Category quick pills */}
          <nav aria-label="Shop by category" className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
            <Link href={hrefWith({ category: null, page: null })} aria-current={!activeCategory ? "true" : undefined} className={cn("chip shrink-0 px-4 py-2 text-[11px]", !activeCategory && "chip-active")}>
              All pieces
            </Link>
            {categories.map((category) => {
              const active = activeCategory === category.slug;
              return (
                <Link key={category.id} href={hrefWith({ category: category.slug, page: null })} aria-current={active ? "true" : undefined} className={cn("chip shrink-0 px-4 py-2 text-[11px]", active && "chip-active")}>
                  {category.name}
                  {typeof category._count?.products === "number" && <span className={active ? "text-ink/60" : "text-muted/70"}>{category._count.products}</span>}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Catalogue */}
      <div className="site-container pb-16">
        <CatalogueControls
          categories={categories.map((c) => ({ name: c.name, slug: c.slug, count: c._count?.products }))}
          facets={{ conditions: facets.conditions, colors: facets.colors, brands: facets.brands, minPrice: facets.minPrice, maxPrice: facets.maxPrice }}
          resultCount={total}
        >
          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center border border-dashed border-line bg-charcoal/50 px-6 py-20 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line bg-surface text-mustard">
                <SearchX size={28} />
              </span>
              <h2 className="display mt-5 text-2xl text-chalk">NOTHING MATCHES</h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                No pieces match those filters. Try clearing a few — the rack is full of one-of-one finds, all pre-worn, washed, and like new.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/shop" className="btn-primary">Clear all filters</Link>
                <Link href="/" className="btn-outline">Back home</Link>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-5 lg:grid-cols-3 2xl:grid-cols-4">
                {products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
              </div>

              <div className="mt-12 flex flex-col items-center gap-4 border-t border-line pt-6 sm:flex-row sm:justify-between">
                <p className="text-xs uppercase tracking-wider text-muted" aria-live="polite">
                  Showing <span className="font-bold text-chalk">{rangeFrom}–{rangeTo}</span> of <span className="font-bold text-chalk">{total}</span> pieces
                </p>
                {pages > 1 && (
                  <nav className="flex items-center gap-1.5" aria-label="Pagination">
                    <Link href={pageHref(Math.max(1, page - 1))} aria-disabled={page === 1} aria-label="Previous page" className={cn("btn-outline btn-sm", page === 1 && "pointer-events-none opacity-40")}>
                      <ChevronLeft size={14} /> Prev
                    </Link>
                    {pageList.map((entry, i) =>
                      entry === "…" ? (
                        <span key={`gap-${i}`} className="px-1 text-muted" aria-hidden="true">…</span>
                      ) : (
                        <Link key={entry} href={pageHref(entry)} aria-current={entry === page ? "page" : undefined} aria-label={`Page ${entry}`} className={cn("flex h-9 min-w-9 items-center justify-center border px-2 text-xs font-bold transition-colors", entry === page ? "border-mustard bg-mustard text-ink" : "border-line text-muted hover:border-mustard hover:text-mustard")}>{entry}</Link>
                      ),
                    )}
                    <Link href={pageHref(Math.min(pages, page + 1))} aria-disabled={page === pages} aria-label="Next page" className={cn("btn-outline btn-sm", page === pages && "pointer-events-none opacity-40")}>
                      Next <ChevronRight size={14} />
                    </Link>
                  </nav>
                )}
              </div>
            </>
          )}

          <div className="mt-14 flex flex-col items-center gap-3 border border-dashed border-line px-6 py-8 text-center">
            <SwooshMark className="h-4 w-40 opacity-70" />
            <p className="hand text-2xl text-mustard">can&apos;t find your size?</p>
            <p className="max-w-md text-sm text-muted">Most pieces are one of one and go fast. New drops land weekly — all pre-worn, washed, and feeling brand new.</p>
            <Link href="/collection/new-arrivals" className="btn-outline mt-1">Shop new arrivals <ArrowRight size={14} /></Link>
          </div>
        </CatalogueControls>
      </div>
    </>
  );
}

function buildPageList(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set<number>([1, 2, total - 1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const list: (number | "…")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) list.push("…");
    list.push(p);
  });
  return list;
}
