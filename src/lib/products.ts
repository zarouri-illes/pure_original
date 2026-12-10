import { mockProducts, mockCategories, mockCollections, type Product } from "@/lib/mock-data";

export type ProductFilters = {
  search?: string; category?: string; sizes?: string[]; minPrice?: number; maxPrice?: number; inStock?: boolean;
  condition?: string[]; color?: string[]; brand?: string[]; sort?: string; page?: number; perPage?: number; collection?: string; featured?: boolean;
};

export async function getProducts(filters: ProductFilters = {}) {
  const { search, category, sizes = [], minPrice, maxPrice, inStock, condition = [], color = [], brand = [], sort = "featured", page = 1, perPage = 12, collection, featured } = filters;
  let list = mockProducts.filter((p) => p.status === "PUBLISHED");
  if (search) { const q = search.toLowerCase(); list = list.filter((p) => [p.name,p.description,p.tags,p.brand??"",p.category?.name??""].join(" ").toLowerCase().includes(q)); }
  if (category) list = list.filter((p) => p.category?.slug === category);
  if (minPrice !== undefined) list = list.filter((p) => p.price >= minPrice);
  if (maxPrice !== undefined) list = list.filter((p) => p.price <= maxPrice);
  if (condition.length) list = list.filter((p) => condition.includes(p.condition));
  if (color.length) list = list.filter((p) => p.color && color.includes(p.color));
  if (brand.length) list = list.filter((p) => p.brand && brand.includes(p.brand));
  if (featured) list = list.filter((p) => p.featured);
  if (inStock) list = list.filter((p) => totalStock(p) > 0);
  if (sizes.length) list = list.filter((p) => p.variants.some((v) => sizes.includes(v.name) && v.stockQuantity > 0));
  if (collection) {
    const map: Record<string,string[]> = { "new-arrivals":["p1","p2","p3","p7","p8","p10"], "curated-drops":["p1","p4","p6","p7","p9","p11"], "one-of-one":["p6","p7","p12","p13","p15"] };
    const ids = new Set(map[collection] ?? []);
    list = list.filter((p) => ids.has(p.id));
  }
  list = [...list].sort((a,b) => {
    switch (sort) {
      case "price-asc": return a.price - b.price;
      case "price-desc": return b.price - a.price;
      case "newest": return (b.publishedAt??"").localeCompare(a.publishedAt??"");
      case "name": return a.name.localeCompare(b.name);
      default: return Number(b.featured) - Number(a.featured) || (b.publishedAt??"").localeCompare(a.publishedAt??"");
    }
  });
  const total = list.length;
  const start = (page - 1) * perPage;
  return { products: list.slice(start, start + perPage), total, pages: Math.ceil(total / perPage), page };
}

export async function getProductBySlug(slug: string) { return mockProducts.find((p) => p.slug === slug) ?? null; }
export async function getProductById(id: string) { return mockProducts.find((p) => p.id === id) ?? null; }
export async function getRelatedProducts(productId: string, categoryId: string | null, limit = 4) {
  return mockProducts.filter((p) => p.status === "PUBLISHED" && p.id !== productId && (categoryId ? p.categoryId === categoryId : true)).slice(0, limit);
}
export async function getCategories(_activeOnly = true) { return mockCategories.filter((c) => _activeOnly ? c.isActive : true); }
export async function getCollections() { return mockCollections.filter((c) => c.isActive); }
export async function getCollectionBySlug(slug: string) {
  const collection = mockCollections.find((c) => c.slug === slug);
  if (!collection) return null;
  const map: Record<string,string[]> = { "new-arrivals":["p1","p2","p3","p7","p8","p10"], "curated-drops":["p1","p4","p6","p7","p9","p11"], "one-of-one":["p6","p7","p12","p13","p15"] };
  const ids = map[slug] ?? [];
  const products = ids.map((id, i) => { const product = mockProducts.find((p)=>p.id===id); return product ? { product, sortOrder: i } : null; }).filter(Boolean) as {product:Product; sortOrder:number}[];
  return { ...collection, products };
}
export async function getFilterFacets() {
  const products = mockProducts.filter((p)=>p.status==="PUBLISHED");
  const unique = (values: (string | null)[]) => Array.from(new Set(values.filter(Boolean) as string[])).sort();
  const prices = products.map((p) => p.price);
  return { conditions: unique(products.map((p)=>p.condition)), colors: unique(products.map((p)=>p.color)), brands: unique(products.map((p)=>p.brand)), minPrice: prices.length?Math.min(...prices):0, maxPrice: prices.length?Math.max(...prices):0 };
}
export function totalStock(product: { stockQuantity: number; sizeMode: string; variants: { stockQuantity: number }[] }) {
  if (product.sizeMode === "MULTIPLE") return product.variants.reduce((sum, v) => sum + v.stockQuantity, 0);
  return product.stockQuantity;
}
export { mockProducts, mockCategories, mockCollections };
