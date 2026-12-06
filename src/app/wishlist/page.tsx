import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { Breadcrumbs, EmptyState } from "@/components/store/SectionHeading";
import { AccountNav } from "@/components/store/AccountNav";
import { WishlistGrid } from "@/components/store/WishlistGrid";

export const dynamic = "force-dynamic";
export const metadata = { title: "Favourites" };

export default async function WishlistPage() {
  const session = await requireUser();
  const [rows, user] = await Promise.all([
    prisma.wishlistItem.findMany({
      where: { userId: session.userId },
      include: {
        product: {
          include: {
            images: { orderBy: { sortOrder: "asc" } },
            variants: { orderBy: { sortOrder: "asc" } },
            category: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.user.findUnique({ where: { id: session.userId } }),
  ]);
  const products = rows.map((row) => row.product).filter((product) => product.status === "PUBLISHED");

  return (
    <div className="site-container pb-12">
      <Breadcrumbs items={[{ label: "My account", href: "/account" }, { label: "Favourites" }]} />
      <h1 className="display mb-8 text-5xl underline-mark inline-block sm:text-7xl">FAVOURITES</h1>
      <div className="flex flex-col gap-8 lg:flex-row">
        <AccountNav active="favourites" name={user?.name ?? session.name} />
        <div className="min-w-0 flex-1">
          {products.length === 0 ? (
            <EmptyState title="NOTHING SAVED YET" text="Tap the heart on any piece to keep it here for later." actionHref="/shop" actionLabel="FIND SOMETHING" />
          ) : (
            <WishlistGrid products={products} />
          )}
        </div>
      </div>
    </div>
  );
}
