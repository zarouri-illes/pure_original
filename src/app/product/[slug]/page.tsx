import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, getRelatedProducts } from "@/lib/products";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Breadcrumbs } from "@/components/store/SectionHeading";
import { ProductGallery } from "@/components/store/ProductGallery";
import { ProductPurchase } from "@/components/store/ProductPurchase";
import { ProductCard } from "@/components/store/ProductCard";
import { SectionHeading } from "@/components/store/SectionHeading";
import { formatMoney } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product || product.status !== "PUBLISHED") return { title: "Product not found" };
  const image = product.images[0]?.imageUrl;
  return {
    title: product.seoTitle || product.name,
    description: product.seoDescription || product.description.slice(0, 160),
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 160),
      images: image ? [image] : undefined,
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product || product.status !== "PUBLISHED") notFound();

  const [related, session] = await Promise.all([
    getRelatedProducts(product.id, product.categoryId),
    getSession(),
  ]);
  const savedRow = session
    ? await prisma.wishlistItem.findUnique({
        where: { userId_productId: { userId: session.userId, productId: product.id } },
      })
    : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((image) => image.imageUrl),
    sku: product.sku ?? product.id,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : undefined,
    offers: {
      "@type": "Offer",
      priceCurrency: "TND",
      price: (product.price / 100).toFixed(2),
      availability: product.stockQuantity > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="site-container pb-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs
        items={[
          { label: "Shop", href: "/shop" },
          ...(product.category ? [{ label: product.category.name, href: `/category/${product.category.slug}` }] : []),
          { label: product.name },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <ProductGallery images={product.images} name={product.name} />
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ProductPurchase product={product} saved={Boolean(savedRow)} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20 border-t border-line pt-12">
          <SectionHeading eyebrow="you might also like" title="MORE FROM THE RACK" href="/shop" linkLabel="SHOP ALL" />
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-4">
            {related.map((item, index) => <ProductCard key={item.id} product={item} index={index} />)}
          </div>
        </section>
      )}

      <div className="mt-12 text-center text-xs text-muted">
        <p>Reference: {product.sku ?? product.id.slice(-6).toUpperCase()} · {formatMoney(product.price)}</p>
      </div>
    </div>
  );
}
