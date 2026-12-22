import { mockProducts, mockCategories, mockCollections, type Product, type Category, type Collection, type ProductImage, type Variant } from "@/lib/mock-data";
import { BRANDS } from "@/lib/constants";
import { totalStock } from "@/lib/utils";
import { getDbAsync } from "@/db";
import { categories as categoriesTable, collections as collectionsTable, products as productsTable, productImages as productImagesTable, variants as variantsTable, collectionProducts as collectionProductsTable } from "@/db/schema";

export type ProductFilters = {
  search?: string; category?: string; sizes?: string[]; minPrice?: number; maxPrice?: number; inStock?: boolean;
  condition?: string[]; color?: string[]; brand?: string[]; sort?: string; page?: number; perPage?: number; collection?: string; featured?: boolean;
};

const MOCK_COLLECTION_MAP: Record<string, string[]> = {
  "new-arrivals": ["p1", "p2", "p3", "p4", "p7", "p8", "p17", "p18", "p21", "p22"],
  "curated-drops": ["p1", "p5", "p9", "p10", "p12", "p16", "p19", "p20"],
  "one-of-one": ["p2", "p3", "p7", "p9", "p11", "p13", "p18"],
};

type CatalogData = {
  products: Product[];
  categories: Category[];
  collections: Collection[];
  collectionProductIds: Record<string, string[]>;
};

function mockCatalog(): CatalogData {
  return {
    products: mockProducts,
    categories: mockCategories,
    collections: mockCollections,
    collectionProductIds: MOCK_COLLECTION_MAP,
  };
}

async function loadCatalog(): Promise<CatalogData> {
  try {
    const db = await getDbAsync();
    const [categoryRows, collectionRows, productRows, imageRows, variantRows, collectionProductRows] = await Promise.all([
      db.select().from(categoriesTable),
      db.select().from(collectionsTable),
      db.select().from(productsTable),
      db.select().from(productImagesTable),
      db.select().from(variantsTable),
      db.select().from(collectionProductsTable),
    ]);

    const sortedCategories = [...categoryRows].sort((a, b) => a.sortOrder - b.sortOrder);
    const imagesByProduct = new Map<string, ProductImage[]>();
    for (const row of [...imageRows].sort((a, b) => a.sortOrder - b.sortOrder)) {
      const list = imagesByProduct.get(row.productId) ?? [];
      list.push({
        id: row.id,
        imageUrl: row.imageUrl,
        altText: row.altText,
        sortOrder: row.sortOrder,
        isPrimary: row.isPrimary,
      });
      imagesByProduct.set(row.productId, list);
    }
    const variantsByProduct = new Map<string, Variant[]>();
    for (const row of [...variantRows].sort((a, b) => a.sortOrder - b.sortOrder)) {
      const list = variantsByProduct.get(row.productId) ?? [];
      list.push({
        id: row.id,
        productId: row.productId,
        name: row.name,
        sku: row.sku,
        priceOverride: row.priceOverride,
        stockQuantity: row.stockQuantity,
        sortOrder: row.sortOrder,
        isActive: row.isActive,
      });
      variantsByProduct.set(row.productId, list);
    }

    const categories: Category[] = sortedCategories.map((row) => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      description: row.description,
      imageUrl: row.imageUrl,
      sortOrder: row.sortOrder,
      isActive: row.isActive,
      _count: { products: productRows.filter((product) => product.categoryId === row.id).length },
    }));
    const categoryById = new Map(categories.map((category) => [category.id, category]));

    const products: Product[] = productRows.map((row) => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      description: row.description,
      categoryId: row.categoryId,
      price: row.price,
      compareAtPrice: row.compareAtPrice,
      sku: row.sku,
      stockQuantity: row.stockQuantity,
      lowStockThreshold: row.lowStockThreshold,
      sizeMode: row.sizeMode,
      singleSize: row.singleSize,
      condition: row.condition,
      brand: row.brand,
      color: row.color,
      material: row.material,
      measurements: row.measurements,
      era: row.era,
      careNotes: row.careNotes,
      status: row.status as Product["status"],
      featured: row.featured,
      tags: row.tags,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      publishedAt: row.publishedAt,
      category: row.categoryId ? categoryById.get(row.categoryId) ?? null : null,
      images: imagesByProduct.get(row.id) ?? [],
      variants: variantsByProduct.get(row.id) ?? [],
    }));

    const collections: Collection[] = [...collectionRows]
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((row) => ({
        id: row.id,
        name: row.name,
        slug: row.slug,
        description: row.description,
        imageUrl: row.imageUrl,
        sortOrder: row.sortOrder,
        isActive: row.isActive,
      }));

    const collectionProductIds: Record<string, string[]> = {};
    const collectionSlugById = new Map(collections.map((collection) => [collection.id, collection.slug]));
    for (const row of [...collectionProductRows].sort((a, b) => a.sortOrder - b.sortOrder)) {
      const slug = collectionSlugById.get(row.collectionId);
      if (!slug) continue;
      const list = collectionProductIds[slug] ?? [];
      list.push(row.productId);
      collectionProductIds[slug] = list;
    }

    return { products, categories, collections, collectionProductIds };
  } catch (error) {
    console.warn("[catalog] D1 unavailable, falling back to mock data:", error instanceof Error ? error.message : error);
    return mockCatalog();
  }
}

export async function getProducts(filters: ProductFilters = {}) {
  const { products: allProducts, collectionProductIds } = await loadCatalog();
  const { search, category, sizes = [], minPrice, maxPrice, inStock, condition = [], color = [], brand = [], sort = "featured", page = 1, perPage = 12, collection, featured } = filters;
  let list = allProducts.filter((p) => p.status === "PUBLISHED");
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
    const ids = new Set(collectionProductIds[collection] ?? []);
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

export async function getAllProducts() {
  const { products } = await loadCatalog();
  return [...products].sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
}

export async function getProductBySlug(slug: string) {
  const { products } = await loadCatalog();
  return products.find((p) => p.slug === slug) ?? null;
}

export async function getProductById(id: string) {
  const { products } = await loadCatalog();
  return products.find((p) => p.id === id) ?? null;
}

export async function getRelatedProducts(productId: string, categoryId: string | null, limit = 4) {
  const { products } = await loadCatalog();
  return products.filter((p) => p.status === "PUBLISHED" && p.id !== productId && (categoryId ? p.categoryId === categoryId : true)).slice(0, limit);
}

export async function getCategories(_activeOnly = true) {
  const { categories } = await loadCatalog();
  return categories.filter((c) => _activeOnly ? c.isActive : true);
}

export async function getCollections() {
  const { collections } = await loadCatalog();
  return collections.filter((c) => c.isActive);
}

export async function getCollectionBySlug(slug: string) {
  const { products, collections, collectionProductIds } = await loadCatalog();
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) return null;
  const ids = collectionProductIds[slug] ?? [];
  const productsBySlug = new Map(products.map((product) => [product.id, product]));
  const collectionProducts = ids
    .map((id, index) => {
      const product = productsBySlug.get(id);
      return product ? { product, sortOrder: index } : null;
    })
    .filter(Boolean) as { product: Product; sortOrder: number }[];
  return { ...collection, products: collectionProducts };
}

export async function getFilterFacets() {
  const { products: allProducts } = await loadCatalog();
  const products = allProducts.filter((p)=>p.status==="PUBLISHED");
  const unique = (values: (string | null)[]) => Array.from(new Set(values.filter(Boolean) as string[])).sort();
  const prices = products.map((p) => p.price);
  const brandCounts = new Map<string, number>();
  for (const product of products) {
    if (!product.brand) continue;
    brandCounts.set(product.brand, (brandCounts.get(product.brand) ?? 0) + 1);
  }
  const orderedBrands = [
    ...BRANDS.filter((brand) => brandCounts.has(brand)),
    ...Array.from(brandCounts.keys()).filter((brand) => !(BRANDS as readonly string[]).includes(brand)).sort(),
  ];
  const brands = orderedBrands.map((name) => ({ name, count: brandCounts.get(name) ?? 0 }));
  return { conditions: unique(products.map((p)=>p.condition)), colors: unique(products.map((p)=>p.color)), brands, minPrice: prices.length?Math.min(...prices):0, maxPrice: prices.length?Math.max(...prices):0 };
}

export { mockProducts, mockCategories, mockCollections, totalStock };
