import { Breadcrumbs, EmptyState } from "@/components/store/SectionHeading";

export default function WishlistPage() {
  return (
    <div className="site-container pb-16">
      <Breadcrumbs items={[{ label: "Wishlist" }]} />
      <EmptyState title="WISHLIST" text="Save your favourite pieces here. Everything is pre-worn, washed, and feels brand new." actionHref="/shop" actionLabel="SHOP NOW" />
    </div>
  );
}
