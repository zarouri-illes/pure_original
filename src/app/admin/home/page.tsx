import { getHomeSettings } from "@/lib/settings";
import { getAllProducts } from "@/lib/products";
import { HomeSettingsForm } from "./home-settings-form";

export const dynamic = "force-dynamic";

export default async function AdminHomePage() {
  const [home, products] = await Promise.all([getHomeSettings(), getAllProducts()]);
  const published = products.filter((product) => product.status === "PUBLISHED");
  const publishedFeatured = published.filter((product) => product.featured).length;
  return <HomeSettingsForm initial={home} publishedFeatured={publishedFeatured} totalPublished={published.length} />;
}
