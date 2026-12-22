import Link from "next/link";
import { Search } from "lucide-react";
import { getProducts } from "@/lib/products";
import { Breadcrumbs, EmptyState } from "@/components/store/SectionHeading";
import { ProductCard } from "@/components/store/ProductCard";

export const dynamic = "force-dynamic";

export const metadata = { title: "Recherche" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const { products, total } = query
    ? await getProducts({ search: query, perPage: 48 })
    : { products: [], total: 0 };

  return (
    <div className="site-container pb-12">
      <Breadcrumbs items={[{ label: "Recherche" }]} />
      <div className="mb-10">
        <p className="eyebrow">à la chasse</p>
        <h1 className="display mt-2 text-5xl underline-mark inline-block sm:text-7xl">RECHERCHE</h1>
        <form action="/search" method="get" className="mt-6 flex max-w-2xl gap-2">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input name="q" defaultValue={query} placeholder="Rechercher une marque, une veste, une doudoune…" className="field pl-11" autoFocus />
          </div>
          <button className="btn-primary">RECHERCHER</button>
        </form>
        {query && <p className="mt-4 text-sm text-muted">{total} résultat{total > 1 ? "s" : ""} pour « {query} »</p>}
      </div>

      {!query ? (
        <EmptyState title="TU CHERCHES QUELQUE CHOSE ?" text="Tape un mot ci-dessus — une marque, une couleur, une veste. Nous cherchons dans les noms, les descriptions et les tags." actionHref="/catalogue" actionLabel="VOIR LE CATALOGUE" />
      ) : products.length === 0 ? (
        <div className="text-center">
          <EmptyState title="AUCUN RÉSULTAT" text={`Nous n'avons rien trouvé pour « ${query} ». Essaie un mot plus large ou parcours le catalogue complet.`} actionHref="/catalogue" actionLabel="VOIR LE CATALOGUE" />
          <Link href="/contact" className="mt-4 inline-block text-sm text-muted underline underline-offset-4 hover:text-mustard">
Demande-nous si on l&apos;a
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      )}
    </div>
  );
}
