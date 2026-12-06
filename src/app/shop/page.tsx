import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getProducts, getFilterFacets, getCategories } from "@/lib/products";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Breadcrumbs, EmptyState } from "@/components/store/SectionHeading";
import { ProductCard } from "@/components/store/ProductCard";
import { CatalogueControls } from "@/components/store/CatalogueControls";
import { cn } from "@/lib/utils";
import { StarBurstMark, ScratchMark } from "@/components/brand/Marks";
import { SprayDots, DrawScribble } from "@/components/brand/ChalkAnimations";

export const dynamic = "force-dynamic";

type SearchParams = Record<string, string | string[] | undefined>;

function value(params: SearchParams, key: string) {
  const raw = params[key];
  return typeof raw === "string" ? raw : undefined;
}

export default async function ShopPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const session = await getSession();

  const sizes = value(params, "sizes")?.split(",").filter(Boolean);
  const condition = value(params, "condition")?.split(",").filter(Boolean);
  const color = value(params, "color")?.split(",").filter(Boolean);
  const brand = value(params, "brand")?.split(",").filter(Boolean);

  const page = Math.max(1, Number(value(params, "page") ?? 1) || 1);
  const { products, total, pages } = await getProducts({
    search: value(params, "q"),
    category: value(params, "category"),
    sizes,
    condition,
    color,
    brand,
    minPrice: value(params, "min") !== undefined ? Number(value(params, "min")) * 100 : undefined,
    maxPrice: value(params, "max") !== undefined ? Number(value(params, "max")) * 100 : undefined,
    inStock: value(params, "inStock") === "true",
    sort: value(params, "sort"),
    page,
    perPage: 12,
  });

  const [facets, categories, savedRows] = await Promise.all([
    getFilterFacets(),
    getCategories(),
    session
      ? prisma.wishlistItem.findMany({ where: { userId: session.userId }, select: { productId: true } })
      : Promise.resolve([]),
  ]);

  const saved = new Set(savedRows.map((row) => row.productId));

  function pageHref(target: number) {
    const next = new URLSearchParams();
    for (const [key, entry] of Object.entries(params)) {
      if (typeof entry === "string") next.set(key, entry);
    }
    next.set("page", String(target));
    return `/shop?${next.toString()}`;
  }

  return (
    <div className="site-container pb-12">
      <Breadcrumbs items={[{ label: value(params, "category") ? "Category" : "Shop" }]} />

      <div className="relative mb-8 flex flex-wrap items-end justify-between gap-4">
        <SprayDots className="absolute -right-2 -top-4 h-24 w-24 opacity-50" count={7} />
        <ScratchMark className="pointer-events-none absolute right-20 top-10 hidden h-10 w-40 rotate-12 opacity-20 sm:block" />
        <div className="relative">
          <StarBurstMark className="pointer-events-none absolute -left-10 top-8 h-12 w-12 -rotate-12 opacity-70" />
          <p className="eyebrow">el rack kamel</p>
          <h1 className="display mt-2 text-5xl underline-mark inline-block sm:text-7xl">CHRI KOULCH</h1>
          <p className="mt-4 max-w-xl text-sm text-muted">
            Every piece is hand-picked. Most are one-of-one — if you love it, don&apos;t wait.
          </p>
        </div>
        <DrawScribble className="absolute bottom-0 left-1/3 hidden h-8 w-40 opacity-25 lg:block" />
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <CatalogueControls
          categories={categories.map((category) => ({ name: category.name, slug: category.slug }))}
          facets={{
            conditions: facets.conditions,
            colors: facets.colors,
            brands: facets.brands,
            minPrice: facets.minPrice,
            maxPrice: facets.maxPrice,
          }}
          resultCount={total}
        />

        <div>
          {products.length === 0 ? (
            <EmptyState
              title="NOTHING HERE YET"
              text="No pieces match those filters. Try clearing a few to see more of the rack."
              actionHref="/shop"
              actionLabel="CLEAR FILTERS"
            />
          ) : (
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
              {products.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} saved={saved.has(product.id)} />
              ))}
            </div>
          )}

          {pages > 1 && (
            <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Pagination">
              <Link href={pageHref(Math.max(1, page - 1))} aria-disabled={page === 1} className={cn("btn-outline btn-sm", page === 1 && "pointer-events-none opacity-40")}>
                <ChevronLeft size={14} /> PREV
              </Link>
              {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
                <Link
                  key={number}
                  href={pageHref(number)}
                  aria-current={number === page ? "page" : undefined}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center border text-xs font-bold",
                    number === page ? "border-mustard bg-mustard text-ink" : "border-line text-muted hover:border-mustard hover:text-mustard",
                  )}
                >
                  {number}
                </Link>
              ))}
              <Link href={pageHref(Math.min(pages, page + 1))} aria-disabled={page === pages} className={cn("btn-outline btn-sm", page === pages && "pointer-events-none opacity-40")}>
                NEXT <ChevronRight size={14} />
              </Link>
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
