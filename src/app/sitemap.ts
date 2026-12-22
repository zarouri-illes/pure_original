import type { MetadataRoute } from "next";
import { getCategories, getCollections, getProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const [catalogue, categories, collections] = await Promise.all([
    getProducts({ perPage: 1000 }),
    getCategories(false),
    getCollections(),
  ]);
  const staticRoutes = ["", "/catalogue", "/contact", "/faq", "/shipping-returns", "/privacy", "/terms"].map((route) => ({ url: `${base}${route}`, lastModified: new Date() }));
  return [
    ...staticRoutes,
    ...catalogue.products.map((p) => ({ url: `${base}/product/${p.slug}`, lastModified: new Date(p.updatedAt) })),
    ...categories.filter((c) => c.isActive).map((c) => ({ url: `${base}/category/${c.slug}`, lastModified: new Date() })),
    ...collections.map((c) => ({ url: `${base}/collection/${c.slug}`, lastModified: new Date() })),
  ];
}
