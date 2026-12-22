import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDown, Sparkles } from "lucide-react";
import { getCategories, getProducts } from "@/lib/products";
import { getHomeSettings, getStoreSettings } from "@/lib/settings";
import { ProductCard } from "@/components/store/ProductCard";
import { SectionHeading } from "@/components/store/SectionHeading";
import { BrandWall } from "@/components/store/BrandWall";
import {
  GlobeMark,
  SplatterMark,
  StampMark,
  StarBurstMark,
  SprayCanMark,
  ScratchMark,
  ScribbleMark,
  ChalkCircleMark,
  RippedCornerMark,
  SparkMark,
} from "@/components/brand/Marks";
import {
  GraffitiCluster,
  PaintDripReveal,
  RevealTag,
  DrawArrowLoop,
  SprayDots,
} from "@/components/brand/ChalkAnimations";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [home, store, categories, newArrivals, featured] = await Promise.all([
    getHomeSettings(),
    getStoreSettings(),
    getCategories(),
    getProducts({ sort: "newest", perPage: 8 }),
    getProducts({ featured: true, perPage: 4 }),
  ]);

  const titleWords = home.hero.title.split(" ");
  const instagramHandle = (() => {
    const segment = store.social.instagram.split("/").filter(Boolean).pop() ?? "";
    return segment && !segment.includes(".") ? `@${segment.replace(/^@/, "")}` : "@PURE_ORIGINAL";
  })();

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-chalkboard">
        <div className="pointer-events-none absolute inset-0 bg-grain opacity-40" />
        <RippedCornerMark className="pointer-events-none absolute -left-2 -top-2 h-32 w-32 -rotate-12 opacity-80" />
        <RippedCornerMark className="pointer-events-none absolute -bottom-2 -right-2 h-36 w-36 rotate-[168deg] opacity-70" />
        <div className="pointer-events-none absolute -left-16 top-20 h-64 w-64">
          <SplatterMark className="h-full w-full opacity-50" />
        </div>
        <div className="pointer-events-none absolute right-2 top-1/3 h-48 w-48">
          <SplatterMark className="h-full w-full rotate-90 opacity-30" />
        </div>
        <div className="pointer-events-none absolute -right-24 -top-16 h-96 w-96">
          <GlobeMark className="h-full w-full opacity-[0.14]" />
        </div>
        <ScribbleMark className="pointer-events-none absolute bottom-8 left-8 hidden h-10 w-48 -rotate-6 opacity-25 lg:block" />
        <SprayDots className="absolute right-8 bottom-10 hidden h-24 w-24 opacity-40 lg:block" count={7} />

        <div className="site-container relative py-16 sm:py-24 lg:py-28">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <span className="yellow-strip relative inline-flex items-center gap-2 px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-ink">
              <SparkMark className="h-3.5 w-3.5" />
              {home.hero.eyebrow}
            </span>

            <h1 className="display mt-8 text-[clamp(3rem,10vw,8rem)] leading-[0.86] text-chalk">
              {titleWords.map((word, index) => {
                const isLast = index === titleWords.length - 1;
                return (
                  <span
                    key={`${word}-${index}`}
                    className={`relative mx-1.5 inline-block sm:mx-3 ${isLast ? "text-mustard" : ""}`}
                    style={{ transform: `rotate(${index % 2 === 0 ? -2.5 : 1.5}deg)` }}
                  >
                    {word}
                    {isLast && <SparkMark className="absolute -right-5 -top-2 h-6 w-6 sm:-right-7 sm:h-8 sm:w-8" />}
                  </span>
                );
              })}
            </h1>

            <div className="relative mt-8 w-full max-w-2xl">
              <p className="hand absolute -top-9 left-1/2 -translate-x-[85%] -rotate-3 whitespace-nowrap text-3xl text-mustard">
                unique, toujours.
              </p>
              <p className="text-base leading-relaxed text-muted sm:text-lg">{home.hero.subtitle}</p>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link href={(home.hero.primaryCta?.href || '/shop')} className="btn-primary group text-sm">
                {(home.hero.primaryCta?.label || 'ACHETER')}
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href={(home.hero.secondaryCta?.href || '/collection/new-arrivals')} className="btn-outline text-sm">
                {(home.hero.secondaryCta?.label || 'NOUVEAUTÉS')}
              </Link>
            </div>

            {home.hero.note.split("·").map((item) => item.trim()).filter(Boolean).length > 0 && (
              <div className="mt-12 flex w-full max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-line/70 pt-7 text-[11px] uppercase tracking-[0.14em] text-muted">
                {home.hero.note.split("·").map((item) => item.trim()).filter(Boolean).map((item, index) => (
                  <span key={item} className="flex items-center gap-2">
                    {index === 0 ? <Sparkles size={14} className="text-mustard" /> : <span className="h-1 w-1 rotate-45 bg-mustard" />}
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="brands" className="relative overflow-hidden border-b border-line bg-ink py-14 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-grain opacity-20" />
        <ScratchMark className="pointer-events-none absolute -right-10 top-6 h-16 w-56 -rotate-6 opacity-10" />
        <div className="site-container relative">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="relative max-w-2xl">
              <p className="eyebrow mb-2">les marques</p>
              <h2 className="display text-3xl text-chalk sm:text-4xl lg:text-5xl">LES LABELS QU&apos;ON PORTE</h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                Des vestes et doudounes signées par les références de l&apos;outdoor et du streetwear.
              </p>
            </div>
            <p className="hand hidden -rotate-3 text-2xl text-mustard sm:block">toutes vérifiées.</p>
          </div>
          <BrandWall />
        </div>
      </section>

      <section className="site-container relative py-16 sm:py-20">
        <GraffitiCluster variant="scratch" className="-right-4 top-6 h-32 w-56 opacity-70" />
        <SprayDots className="absolute -left-6 bottom-10 h-24 w-24 opacity-60" count={6} />
        <SectionHeading
          eyebrow="tout juste arrivé"
          title={"DU NOUVEAU DANS LE RACK"}
          text={"Des pièces fraîches, choisies à la main. Une fois parties, elles ne reviennent pas."}
          href="/catalogue?sort=newest"
          linkLabel="VOIR TOUT"
        />
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
          {newArrivals.products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      <section className="relative border-y border-line bg-charcoal py-16 sm:py-20">
        <ScratchMark className="pointer-events-none absolute right-0 top-4 h-16 w-64 rotate-12 opacity-10" />
        <div className="site-container relative">
          <SectionHeading eyebrow="choisis ton style" title={home.categoriesTitle} text={"Choisis ta couche d'hiver. Chaque pièce est unique."} href="/catalogue" linkLabel="TOUTES LES PIÈCES" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-4">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                href={`/category/${category.slug}`}
                className="group relative aspect-[4/3] overflow-hidden border border-line bg-surface"
              >
                {category.imageUrl && (
                  <Image
                    src={category.imageUrl}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover opacity-70 transition-all duration-500 group-hover:scale-105 group-hover:opacity-90"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="relative inline-block">
                    <p className="hand relative z-[1] text-xl text-mustard">{String(index + 1).padStart(2, "0")}</p>
                    <ChalkCircleMark className="absolute -left-3 -top-3 h-10 w-16 -rotate-6 opacity-0 transition-all duration-300 group-hover:opacity-90" />
                  </div>
                  <h3 className="display text-lg leading-none text-chalk transition-colors group-hover:text-mustard sm:text-xl">{category.name}</h3>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-muted">{category._count?.products ?? 0} pièces</p>
                </div>
                <StarBurstMark className="absolute right-2 top-2 h-8 w-8 -rotate-12 opacity-0 transition-all duration-300 group-hover:rotate-12 group-hover:opacity-90" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {home.promo.enabled && (
        <section className="site-container py-16 sm:py-20">
          <div className="relative overflow-hidden border-2 border-mustard bg-mustard px-6 py-12 text-ink sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute inset-0 bg-grain opacity-20" />
            <PaintDripReveal className="absolute left-0 top-0 h-24 w-full text-ink/15" />
            <GlobeMark className="pointer-events-none absolute -right-16 -top-20 h-80 w-80 text-ink/10" />
            <ScribbleMark className="pointer-events-none absolute bottom-6 left-8 h-10 w-48 text-ink/20" />
            <SprayDots className="absolute right-1/3 top-4 h-24 w-24 text-ink/20" count={8} color="text-ink" />
            <StarBurstMark className="pointer-events-none absolute left-[55%] top-6 hidden h-20 w-20 rotate-12 text-ink/15 lg:block" />
            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div>
                <span className="relative inline-block border-2 border-ink bg-ink px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-mustard">
                  {home.promo.label}
                  <SparkMark className="absolute -right-5 -top-3 h-5 w-5 text-ink" />
                </span>
                <h2 className="display mt-4 max-w-2xl text-4xl sm:text-6xl">{home.promo.title}</h2>
                <p className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-ink/80">{home.promo.text}</p>
              </div>
              <div className="relative shrink-0">
                <SprayCanMark className="pointer-events-none absolute -left-16 -top-10 hidden h-24 w-20 -rotate-12 text-ink/25 md:block" />
                <Link href={(home.promo.ctaHref || '/shop')} className="btn-dark relative text-sm">
                  {(home.promo.ctaLabel || 'VOIR')} <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="site-container relative py-6 sm:py-10">
        <GraffitiCluster variant="spray" className="-left-8 top-0 h-36 w-36 opacity-60" />
        <StampMark label="HAND PICKED" className="absolute right-4 top-8 hidden rotate-6 md:block" />
        <SectionHeading eyebrow="le meilleur" title={home.featuredTitle} text={home.featuredText} href="/collection/curated-drops" linkLabel="VOIR LA COLLECTION" />
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-4">
          {featured.products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      <section className="relative mt-16 overflow-hidden border-y border-line bg-chalkboard py-16 sm:py-24">
        <SprayDots className="absolute left-4 top-6 h-24 w-24 opacity-50" count={7} />
        <ScratchMark className="pointer-events-none absolute bottom-6 right-6 h-14 w-44 -rotate-6 opacity-20" />
        <div className="site-container grid items-center gap-12 lg:grid-cols-2">
          <div className="relative order-2 lg:order-1">
            <div className="yellow-strip absolute -left-6 -top-6 h-32 w-32 rotate-[-14deg] opacity-90" />
            <div className="relative aspect-[4/3] overflow-hidden border border-line">
              <Image
                src="/images/products/rack-neutral.jpg"
                alt="Un rail de vestes et doudounes d'hiver sélectionnées à la main"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
            <DrawArrowLoop className="absolute -right-10 -top-14 hidden h-36 w-40 rotate-12 opacity-60 lg:block" delay={0.2} />
            <div className="tape absolute -bottom-4 right-6 h-10 w-28 rotate-6" />
            <RevealTag className="absolute -bottom-8 left-4 sm:left-10" rotate={-4}>
              <div className="paper-panel px-5 py-3 shadow-xl">
                <p className="hand text-2xl text-ink">y&apos;a pas mieux.</p>
              </div>
            </RevealTag>
            <StarBurstMark className="pointer-events-none absolute -left-4 bottom-16 h-14 w-14 rotate-12 text-mustard opacity-80" />
          </div>
          <div className="order-1 lg:order-2">
            <p className="eyebrow">notre histoire</p>
            <h2 className="display mt-3 text-4xl underline-mark inline-block sm:text-6xl">{home.storyTitle}</h2>
            <p className="mt-6 max-w-xl leading-relaxed text-muted">{home.storyText}</p>
            <div className="mt-8 grid max-w-xl grid-cols-2 gap-4">
              {home.storyPoints.map((item) => (
                <div key={item} className="flex items-start gap-2 border-t border-line pt-3 text-sm text-chalk">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-mustard" />
                  {item}
                </div>
              ))}
            </div>
            <Link href={(home.storyCta.href || "/catalogue")} className="btn-outline mt-8 text-xs">
              {(home.storyCta.label || "EN SAVOIR PLUS")} <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="site-container py-16 sm:py-20">
        <div className="relative flex flex-col items-center justify-between gap-6 overflow-hidden border border-dashed border-line px-6 py-12 text-center sm:flex-row sm:text-left">
          <SprayCanMark className="pointer-events-none absolute -bottom-8 right-28 hidden h-36 w-28 rotate-12 opacity-15 sm:block" />
          <SparkMark className="absolute left-6 top-4 h-8 w-8 opacity-60" />
          <ScribbleMark className="absolute bottom-3 left-1/3 h-8 w-36 opacity-25" />
          <div>
            <p className="eyebrow">{home.socialTitle}</p>
            <h2 className="display mt-2 text-3xl sm:text-4xl">SUIS LE RACK</h2>
            <p className="mt-3 max-w-lg text-sm text-muted">{home.socialText}</p>
          </div>
          <a href={store.social.instagram} target="_blank" rel="noopener noreferrer" className="btn-primary relative">
            {instagramHandle} <ArrowRight size={16} />
            <StarBurstMark className="pointer-events-none absolute -right-5 -top-6 h-8 w-8 rotate-12" />
          </a>
        </div>
      </section>

      <div className="fixed bottom-6 left-6 z-30 hidden opacity-30 xl:block">
        <ArrowDown size={28} />
      </div>
    </>
  );
}
