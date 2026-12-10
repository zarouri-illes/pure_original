import type { MetadataRoute } from "next";
import { mockProducts, mockCategories, mockCollections } from "@/lib/mock-data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const staticRoutes = ["", "/shop", "/about", "/contact", "/faq", "/shipping-returns", "/privacy", "/terms"].map((route) => ({ url: `${base}${route}`, lastModified: new Date() }));
  return [
    ...staticRoutes,
    ...mockProducts.filter((p)=>p.status==="PUBLISHED").map((p) => ({ url: `${base}/product/${p.slug}`, lastModified: new Date(p.updatedAt) })),
    ...mockCategories.filter((c)=>c.isActive).map((c) => ({ url: `${base}/category/${c.slug}`, lastModified: new Date() })),
    ...mockCollections.filter((c)=>c.isActive).map((c) => ({ url: `${base}/collection/${c.slug}`, lastModified: new Date() })),
  ];
}
