import { notFound } from "next/navigation";
import Image from "next/image";
import { getCollectionBySlug, getCollections } from "@/lib/products";
import { Breadcrumbs, EmptyState } from "@/components/store/SectionHeading";
import { ProductCard } from "@/components/store/ProductCard";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const collections = await getCollections();
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);
  return {
    title: collection?.name ?? "Collection",
    description: collection?.description ?? "A curated pure_original collection.",
  };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);
  if (!collection || !collection.isActive) notFound();

  const products = collection.products
    .map((entry) => entry.product)
    .filter((product) => product.status === "PUBLISHED");

  return (
    <div className="site-container pb-12">
      <Breadcrumbs items={[{ label: "Collections", href: "/shop" }, { label: collection.name }]} />

      <div className="relative mb-10 overflow-hidden border border-line bg-charcoal">
        {collection.imageUrl && (
          <Image src={collection.imageUrl} alt={collection.name} fill sizes="100vw" className="object-cover opacity-30" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent" />
        <div className="relative px-6 py-12 sm:px-10 sm:py-16">
          <p className="eyebrow">curated by hand</p>
          <h1 className="display mt-2 text-5xl underline-mark inline-block sm:text-7xl">{collection.name}</h1>
          {collection.description && <p className="mt-4 max-w-lg text-sm text-muted">{collection.description}</p>}
        </div>
      </div>

      {products.length === 0 ? (
        <EmptyState title="NOTHING HERE YET" text="This collection is being put together. Explore the full rack in the meantime." actionHref="/shop" actionLabel="SHOP ALL" />
      ) : (
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      )}
    </div>
  );
}
