import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";

export type ProductFilters = {
  search?: string;
  category?: string;
  sizes?: string[];
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  condition?: string[];
  color?: string[];
  brand?: string[];
  sort?: string;
  page?: number;
  perPage?: number;
  collection?: string;
  featured?: boolean;
};

const productInclude = {
  category: true,
  images: { orderBy: { sortOrder: "asc" as const } },
  variants: { orderBy: { sortOrder: "asc" as const } },
} satisfies Prisma.ProductInclude;

export async function getProducts(filters: ProductFilters = {}) {
  const {
    search,
    category,
    sizes = [],
    minPrice,
    maxPrice,
    inStock,
    condition = [],
    color = [],
    brand = [],
    sort = "featured",
    page = 1,
    perPage = 12,
    collection,
    featured,
  } = filters;

  const and: Prisma.ProductWhereInput[] = [
    { status: "PUBLISHED" },
  ];

  if (search) {
    and.push({
      OR: [
        { name: { contains: search } },
        { description: { contains: search } },
        { tags: { contains: search } },
        { brand: { contains: search } },
        { category: { name: { contains: search } } },
      ],
    });
  }
  if (category) and.push({ category: { slug: category } });
  if (minPrice !== undefined) and.push({ price: { gte: minPrice } });
  if (maxPrice !== undefined) and.push({ price: { lte: maxPrice } });
  if (inStock) {
    and.push({
      OR: [
        { sizeMode: { not: "MULTIPLE" }, stockQuantity: { gt: 0 } },
        { variants: { some: { stockQuantity: { gt: 0 } } } },
      ],
    });
  }
  if (condition.length) and.push({ condition: { in: condition } });
  if (color.length) and.push({ color: { in: color } });
  if (brand.length) and.push({ brand: { in: brand } });
  if (featured) and.push({ featured: true });
  if (sizes.length) {
    and.push({ variants: { some: { name: { in: sizes }, stockQuantity: { gt: 0 } } } });
  }
  if (collection) {
    and.push({ collections: { some: { collection: { slug: collection, isActive: true } } } });
  }

  const where: Prisma.ProductWhereInput = { AND: and };

  let orderBy: Prisma.ProductOrderByWithRelationInput[];
  switch (sort) {
    case "price-asc":
      orderBy = [{ price: "asc" }, { publishedAt: "desc" }];
      break;
    case "price-desc":
      orderBy = [{ price: "desc" }, { publishedAt: "desc" }];
      break;
    case "newest":
      orderBy = [{ publishedAt: "desc" }, { createdAt: "desc" }];
      break;
    case "name":
      orderBy = [{ name: "asc" }];
      break;
    default:
      orderBy = [{ featured: "desc" }, { publishedAt: "desc" }, { createdAt: "desc" }];
  }

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: productInclude,
      orderBy,
      skip: (page - 1) * perPage,
      take: perPage,
    }),
    prisma.product.count({ where }),
  ]);

  return { products, total, pages: Math.ceil(total / perPage), page };
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: {
      ...productInclude,
      category: true,
      collections: { include: { collection: true } },
    },
  });
}

export async function getProductById(id: string) {
  return prisma.product.findUnique({ where: { id }, include: productInclude });
}

export async function getRelatedProducts(productId: string, categoryId: string | null, limit = 4) {
  return prisma.product.findMany({
    where: {
      status: "PUBLISHED",
      id: { not: productId },
      OR: categoryId ? [{ categoryId }, { featured: true }] : [{ featured: true }],
    },
    include: productInclude,
    orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
    take: limit,
  });
}

export async function getCategories(activeOnly = true) {
  return prisma.category.findMany({
    where: activeOnly ? { isActive: true } : undefined,
    include: { _count: { select: { products: true } } },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function getCollections() {
  return prisma.collection.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function getCollectionBySlug(slug: string) {
  return prisma.collection.findUnique({
    where: { slug },
    include: {
      products: {
        include: { product: { include: productInclude } },
        orderBy: { sortOrder: "asc" },
      },
    },
  });
}

export async function getFilterFacets() {
  const products = await prisma.product.findMany({
    where: { status: "PUBLISHED" },
    select: { condition: true, color: true, brand: true, price: true },
  });
  const unique = (values: (string | null)[]) => Array.from(new Set(values.filter(Boolean) as string[])).sort();
  const prices = products.map((p) => p.price);
  return {
    conditions: unique(products.map((p) => p.condition)),
    colors: unique(products.map((p) => p.color)),
    brands: unique(products.map((p) => p.brand)),
    minPrice: prices.length ? Math.min(...prices) : 0,
    maxPrice: prices.length ? Math.max(...prices) : 0,
  };
}

export function totalStock(product: { stockQuantity: number; sizeMode: string; variants: { stockQuantity: number }[] }) {
  if (product.sizeMode === "MULTIPLE") {
    return product.variants.reduce((sum, v) => sum + v.stockQuantity, 0);
  }
  return product.stockQuantity;
}
