import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, getRelatedProducts } from "@/lib/products";
import { Breadcrumbs } from "@/components/store/SectionHeading";
import { ProductGallery } from "@/components/store/ProductGallery";
import { ProductPurchase } from "@/components/store/ProductPurchase";
import { ProductCard } from "@/components/store/ProductCard";
import { SectionHeading } from "@/components/store/SectionHeading";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product || product.status !== "PUBLISHED") return { title: "Produit introuvable" };
  const image = product.images[0]?.imageUrl;
  return {
    title: product.name,
    description: product.description.slice(0, 160),
    openGraph: { title: product.name, description: product.description.slice(0, 160), images: image ? [image] : undefined },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product || product.status !== "PUBLISHED") notFound();
  const related = await getRelatedProducts(product.id, product.categoryId);

  return (
    <div className="site-container pb-16">
      <Breadcrumbs
        items={[
          { label: "CATALOGUE", href: "/catalogue" },
          ...(product.category ? [{ label: product.category.name, href: `/category/${product.category.slug}` }] : []),
          { label: product.name },
        ]}
      />

      <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="lg:sticky lg:top-24">
          <ProductGallery images={product.images} name={product.name} />
        </div>
        <ProductPurchase product={product} saved={false} />
      </div>

      {related.length > 0 && (
        <section className="mt-20 sm:mt-24">
          <SectionHeading eyebrow="pour compléter le look" title="ÇA POURRAIT TE PLAIRE" href="/catalogue" linkLabel="VOIR LE CATALOGUE" />
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-4">
            {related.map((p, index) => <ProductCard key={p.id} product={p} index={index} />)}
          </div>
        </section>
      )}
    </div>
  );
}
