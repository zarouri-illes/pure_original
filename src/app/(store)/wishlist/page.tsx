import { Breadcrumbs, EmptyState } from "@/components/store/SectionHeading";

export default function WishlistPage() {
  return (
    <div className="site-container pb-16">
      <Breadcrumbs items={[{ label: "Favoris" }]} />
      <EmptyState title="FAVORIS" text="Retrouve ici tes pièces préférées." actionHref="/catalogue" actionLabel="VOIR LE CATALOGUE" />
    </div>
  );
}
