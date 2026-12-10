import { notFound } from "next/navigation";
import { getProducts, getCategories } from "@/lib/products";
import { Breadcrumbs, EmptyState } from "@/components/store/SectionHeading";
import { ProductCard } from "@/components/store/ProductCard";
import Image from "next/image";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = (await getCategories(false)).find((c) => c.slug === slug);
  return { title: category?.name ?? "Category", description: category?.description ?? "Browse pure_original vintage clothing by category." };
}

export default async function CategoryPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | undefined>>; }) {
  const { slug } = await params;
  const query = await searchParams;
  const category = (await getCategories(false)).find((c) => c.slug === slug);
  if (!category || !category.isActive) notFound();
  const sort = query.sort ?? "featured";
  const { products } = await getProducts({ category: slug, sort, perPage: 48 });

  return (
    <div className="site-container pb-12">
      <Breadcrumbs items={[{ label: category.name }]} />
      <div className="relative mb-10 overflow-hidden border border-line bg-charcoal">
        {category.imageUrl && <Image src={category.imageUrl} alt={category.name} fill sizes="100vw" className="object-cover opacity-30" />}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent" />
        <div className="relative px-6 py-12 sm:px-10 sm:py-16">
          <p className="eyebrow">the collection</p>
          <h1 className="display mt-2 text-5xl underline-mark inline-block sm:text-7xl">{category.name}</h1>
          {category.description && <p className="mt-4 max-w-lg text-sm text-muted">{category.description}</p>}
          <p className="mt-3 text-xs uppercase tracking-wider text-mustard">{products.length} pieces · pre-worn &amp; washed</p>
        </div>
      </div>
      {products.length === 0 ? (
        <EmptyState title="NOTHING HERE YET" text="No pieces here right now. Check back soon — everything arrives pre-worn, washed, and like new." actionHref="/shop" actionLabel="SHOP EVERYTHING" />
      ) : (
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      )}
    </div>
  );
}
