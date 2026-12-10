import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDown, Sparkles } from "lucide-react";
import { getCategories, getProducts } from "@/lib/products";
import { getHomeSettings, getStoreSettings } from "@/lib/settings";
import { ProductCard } from "@/components/store/ProductCard";
import { SectionHeading } from "@/components/store/SectionHeading";
import {
  ArrowMark,
  CrownMark,
  GlobeMark,
  SplatterMark,
  SwooshMark,
  StampMark,
  StarBurstMark,
  SprayCanMark,
  ScratchMark,
  ScribbleMark,
  ChalkCircleMark,
  RippedCornerMark,
  CrumpledTapeMark,
  SparkMark,
} from "@/components/brand/Marks";
import {
  GraffitiCluster,
  ParallaxMark,
  PaintDripReveal,
  RevealTag,
  DrawArrowLoop,
  DrawCrown,
  DrawCircle,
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

  const heroImage = newArrivals.products.find((product) => product.images[0])?.images[0]?.imageUrl;

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-chalkboard">
        <div className="pointer-events-none absolute inset-0 bg-grain opacity-40" />
        <RippedCornerMark className="pointer-events-none absolute -left-2 -top-2 h-32 w-32 -rotate-12 opacity-80" />
        <RippedCornerMark className="pointer-events-none absolute -bottom-2 -right-2 h-36 w-36 rotate-[168deg] opacity-70" />
        <ParallaxMark distance={34} className="absolute -left-16 top-20 h-64 w-64">
          <SplatterMark className="h-full w-full opacity-50" />
        </ParallaxMark>
        <ParallaxMark distance={-24} className="absolute right-2 top-1/3 h-48 w-48">
          <SplatterMark className="h-full w-full rotate-90 opacity-30" />
        </ParallaxMark>
        <ParallaxMark distance={18} className="absolute -right-24 -top-16 h-96 w-96">
          <GlobeMark className="h-full w-full opacity-[0.14]" />
        </ParallaxMark>
        <GraffitiCluster variant="burst" className="right-[38%] top-10 hidden h-52 w-64 lg:block" />
        <GraffitiCluster variant="spray" className="bottom-24 right-4 h-40 w-40 opacity-70" />
        <DrawArrowLoop className="pointer-events-none absolute bottom-8 left-1 h-32 w-40 opacity-50 sm:left-8" delay={0.6} />

        <div className="site-container relative grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="relative z-10">
            <MotionFade delay={0}>
              <span className="yellow-strip inline-block px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-ink">
                {home.hero.eyebrow}
              </span>
            </MotionFade>

            <div className="relative mt-6 h-16 w-24">
              <CrownMark className="absolute inset-0 h-full w-full animate-float-slow opacity-30" />
              <DrawCrown className="absolute inset-0 h-full w-full" delay={0.25} />
            </div>

            <h1 className="display mt-2 text-[clamp(3rem,9vw,7.5rem)] text-chalk">
              {home.hero.title.split(" ").map((word, index) => (
                <MotionFade
                  key={`${word}-${index}`}
                  delay={0.12 + index * 0.07}
                  rotate={index % 2 === 0 ? -2.5 : 1.5}
                  className="relative mr-3 inline-block"
                >
                  <span className={index === 3 ? "text-mustard" : ""}>{word}</span>
                  {index === 3 && <SparkMark className="absolute -right-5 -top-2 h-6 w-6" />}
                </MotionFade>
              ))}
            </h1>

            <MotionFade delay={0.5}>
              <div className="relative mt-5 max-w-xl">
                <p className="hand absolute -top-8 left-6 text-3xl -rotate-3 text-mustard">pre-worn &amp; washed — like new.</p>
                <SwooshMark className="absolute -bottom-2 left-0 h-4 w-44 opacity-80" />
                <p className="text-base leading-relaxed text-muted sm:text-lg">{home.hero.subtitle}</p>
              </div>
            </MotionFade>

            <MotionFade delay={0.62}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={(home.hero.primaryCta?.href || '/shop')} className="btn-primary group text-sm">
                  {(home.hero.primaryCta?.label || 'SHOP NOW')}
                  <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href={(home.hero.secondaryCta?.href || '/collection/new-arrivals')} className="btn-outline text-sm">
                  {(home.hero.secondaryCta?.label || 'SHOP NEW')}
                </Link>
              </div>
            </MotionFade>

            <MotionFade delay={0.75}>
              <div className="mt-10 flex flex-wrap items-center gap-5 text-[11px] uppercase tracking-[0.14em] text-muted">
                <span className="flex items-center gap-2"><Sparkles size={14} className="text-mustard" /> Curated by hand</span>
                <span className="h-1 w-1 rotate-45 bg-mustard" />
                <span>No mass production</span>
                <span className="h-1 w-1 rotate-45 bg-mustard" />
                <span>Pre-worn &amp; washed — like new</span>
              </div>
            </MotionFade>
          </div>

          <MotionFade delay={0.3} className="relative">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-lg">
              <div className="absolute inset-0 rotate-3 border border-line bg-surface" />
              <div className="tape absolute -top-4 left-1/2 z-30 h-10 w-32 -translate-x-1/2 rotate-3" />
              {heroImage && (
                <Image
                  src={heroImage}
                  alt="Hand-picked vintage piece from the pure_original rack"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 42vw"
                  className="relative z-10 -rotate-2 object-cover"
                />
              )}
              <GraffitiCluster variant="scratch" className="-left-16 -top-10 h-32 w-52 opacity-70" />
              <ScribbleMark className="pointer-events-none absolute bottom-6 left-2 z-20 h-8 w-40 -rotate-6 opacity-50 mix-blend-screen" />
              <RevealTag className="absolute -bottom-5 -left-3 z-20 sm:-left-8" rotate={-8}>
                <div className="relative paper-panel px-5 py-3 shadow-xl">
                  <p className="display text-2xl text-ink">WORN ONCE.</p>
                  <p className="hand text-2xl text-ink">loved again.</p>
                  <DrawCircle className="absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] opacity-70" delay={0.7} />
                </div>
              </RevealTag>
              <div className="absolute -right-2 -top-6 z-20 rotate-6 sm:-right-8">
                <StampMark label="100% UNIQUE" />
                <StarBurstMark className="absolute -right-8 -top-6 h-10 w-10 -rotate-12 opacity-80" />
              </div>
              <CrumpledTapeMark className="absolute -bottom-8 right-2 z-20 h-12 w-28 rotate-12 opacity-80" />
              <SprayCanMark className="absolute -left-10 bottom-2 z-20 hidden h-24 w-20 rotate-12 opacity-70 sm:block" />
              <ArrowMark className="absolute -left-12 top-1/3 z-20 h-24 w-20 rotate-12 opacity-50" />
            </div>
          </MotionFade>
        </div>

        <div className="border-t border-line bg-ink/60">
          <div className="no-scrollbar flex items-center gap-8 overflow-hidden py-3 text-[11px] font-bold uppercase tracking-[0.25em] text-muted">
            <div className="flex shrink-0 animate-[marquee_28s_linear_infinite] gap-8">
              {Array.from({ length: 4 }).map((_, index) => (
                <span key={index} className="flex gap-8">
                  <span>THRIFT &amp; VINTAGE</span><span className="text-mustard">✱</span>
                  <span>ONE-OF-ONE PIECES</span><span className="text-mustard">✱</span>
                  <span>PRE-WORN &amp; WASHED</span><span className="text-mustard">✱</span>
                  <span>FEELS LIKE NEW</span><span className="text-mustard">✱</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="site-container relative py-16 sm:py-20">
        <GraffitiCluster variant="scratch" className="-right-4 top-6 h-32 w-56 opacity-70" />
        <SprayDots className="absolute -left-6 bottom-10 h-24 w-24 opacity-60" count={6} />
        <SectionHeading
          eyebrow="just landed"
          title={"JUST LANDED"}
          text={"Fresh pieces, hand-picked, pre-worn and washed — so they feel brand new. Once they're gone, they're gone."}
          href="/shop?sort=newest"
          linkLabel="SHOP ALL"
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
          <SectionHeading eyebrow="pick your lane" title={home.categoriesTitle} text={"Pick a lane. Every piece is one of one — pre-worn, washed, and feeling brand new."} href="/shop" linkLabel="ALL PIECES" />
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
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-muted">{Number(((category as unknown) as { _count?: { products?: number } })._count?.products ?? 0)} pieces</p>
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
                  {(home.promo.ctaLabel || 'SHOP NOW')} <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="site-container relative py-6 sm:py-10">
        <GraffitiCluster variant="spray" className="-left-8 top-0 h-36 w-36 opacity-60" />
        <StampMark label="HAND PICKED" className="absolute right-4 top-8 hidden rotate-6 md:block" />
        <SectionHeading eyebrow="the good stuff" title={home.featuredTitle} text={home.featuredText} href="/collection/curated-drops" linkLabel="SHOP THE COLLECTION" />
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
                alt="A hand-selected rail of vintage clothing"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
            <DrawArrowLoop className="absolute -right-10 -top-14 hidden h-36 w-40 rotate-12 opacity-60 lg:block" delay={0.2} />
            <div className="tape absolute -bottom-4 right-6 h-10 w-28 rotate-6" />
            <RevealTag className="absolute -bottom-8 left-4 sm:left-10" rotate={-4}>
              <div className="paper-panel px-5 py-3 shadow-xl">
                <p className="hand text-2xl text-ink">nothing like it.</p>
              </div>
            </RevealTag>
            <StarBurstMark className="pointer-events-none absolute -left-4 bottom-16 h-14 w-14 rotate-12 text-mustard opacity-80" />
          </div>
          <div className="order-1 lg:order-2">
            <p className="eyebrow">our story</p>
            <h2 className="display mt-3 text-4xl underline-mark inline-block sm:text-6xl">{home.storyTitle}</h2>
            <p className="mt-6 max-w-xl leading-relaxed text-muted">{home.storyText}</p>
            <div className="mt-8 grid max-w-xl grid-cols-2 gap-4">
              {["Curated by hand", "Pre-worn & washed — like new", "Honest condition notes", "Better for the planet"].map((item) => (
                <div key={item} className="flex items-start gap-2 border-t border-line pt-3 text-sm text-chalk">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-mustard" />
                  {item}
                </div>
              ))}
            </div>
            <Link href="/about" className="btn-outline mt-8">
              {home.storyCta.label} <ArrowRight size={16} />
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
            <h2 className="display mt-2 text-3xl sm:text-4xl">FOLLOW THE RACK</h2>
            <p className="mt-3 max-w-lg text-sm text-muted">{home.socialText}</p>
          </div>
          <a href={store.social.instagram} target="_blank" rel="noopener noreferrer" className="btn-primary relative">
            @PURE_ORIGINAL <ArrowRight size={16} />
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

function MotionFade({
  children,
  delay,
  className,
  rotate = 0,
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
  rotate?: number;
}) {
  return (
    <div
      className={className}
      style={{
        animation: `fade-up 0.6s ease-out ${delay}s both`,
        "--fade-rotate": `${rotate}deg`,
      } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
