import { writeFileSync } from "node:fs";
import { mockCategories, mockCollections, mockMessages, mockOrderItems, mockOrders, mockProducts } from "../src/lib/mock-data";

const esc = (value: unknown): string => {
  if (value === null || value === undefined) return "NULL";
  if (typeof value === "number") return String(value);
  if (typeof value === "boolean") return value ? "1" : "0";
  return `'${String(value).replace(/'/g, "''")}'`;
};

const insert = (table: string, columns: string[], rows: unknown[][]) => {
  if (rows.length === 0) return "";
  const values = rows.map((row) => `(${row.map(esc).join(", ")})`).join(",\n  ");
  return `INSERT OR REPLACE INTO ${table} (${columns.join(", ")}) VALUES\n  ${values};\n\n`;
};

const collectionMap: Record<string, string[]> = {
  "new-arrivals": ["p1", "p2", "p3", "p4", "p7", "p8", "p17", "p18", "p21", "p22"],
  "curated-drops": ["p1", "p5", "p9", "p10", "p12", "p16", "p19", "p20"],
  "one-of-one": ["p2", "p3", "p7", "p9", "p11", "p13", "p18"],
};

let sql = "-- Generated from src/lib/mock-data.ts by scripts/generate-seed.ts\n\n";

sql += "PRAGMA foreign_keys = OFF;\n\n";

sql += insert(
  "categories",
  ["id", "name", "slug", "description", "image_url", "sort_order", "is_active"],
  mockCategories.map((c) => [c.id, c.name, c.slug, c.description, c.imageUrl, c.sortOrder, c.isActive]),
);

sql += insert(
  "collections",
  ["id", "name", "slug", "description", "image_url", "sort_order", "is_active"],
  mockCollections.map((c) => [c.id, c.name, c.slug, c.description, c.imageUrl, c.sortOrder, c.isActive]),
);

sql += insert(
  "products",
  [
    "id", "name", "slug", "description", "category_id", "price", "compare_at_price", "sku",
    "stock_quantity", "low_stock_threshold", "size_mode", "single_size", "condition", "brand",
    "color", "material", "measurements", "era", "care_notes", "status", "featured", "tags",
    "created_at", "updated_at", "published_at",
  ],
  mockProducts.map((p) => [
    p.id, p.name, p.slug, p.description, p.categoryId, p.price, p.compareAtPrice, p.sku,
    p.stockQuantity, p.lowStockThreshold, p.sizeMode, p.singleSize, p.condition, p.brand,
    p.color, p.material, p.measurements, p.era, p.careNotes, p.status, p.featured, p.tags,
    p.createdAt, p.updatedAt, p.publishedAt,
  ]),
);

sql += insert(
  "product_images",
  ["id", "product_id", "image_url", "alt_text", "sort_order", "is_primary"],
  mockProducts.flatMap((p) =>
    p.images.map((img) => [img.id, p.id, img.imageUrl, img.altText, img.sortOrder, img.isPrimary]),
  ),
);

sql += insert(
  "variants",
  ["id", "product_id", "name", "sku", "price_override", "stock_quantity", "sort_order", "is_active"],
  mockProducts.flatMap((p) =>
    p.variants.map((v) => [v.id, p.id, v.name, v.sku, v.priceOverride, v.stockQuantity, v.sortOrder, v.isActive]),
  ),
);

sql += insert(
  "collection_products",
  ["collection_id", "product_id", "sort_order"],
  mockCollections.flatMap((c) => {
    const ids = collectionMap[c.slug] ?? [];
    return ids.map((productId, i) => [c.id, productId, i]);
  }),
);

sql += insert(
  "orders",
  [
    "id", "order_number", "status", "payment_method", "payment_status", "subtotal", "shipping_total",
    "discount_total", "total", "customer_name", "customer_email", "customer_phone", "wilaya",
    "address", "created_at", "updated_at",
  ],
  mockOrders.map((o) => [
    o.id, o.orderNumber, o.status, o.paymentMethod, o.paymentStatus, o.subtotal, o.shippingTotal, o.discountTotal, o.total,
    o.customerName, o.email, o.phone, o.wilaya, o.address, o.createdAt, o.updatedAt,
  ]),
);

sql += insert(
  "order_items",
  ["id", "order_id", "product_id", "variant_id", "product_name", "variant_name", "unit_price", "quantity", "line_total"],
  mockOrderItems.map((item) => [
    item.id, item.orderId, item.productId, item.variantId, item.productName, item.variantName, item.unitPrice, item.quantity, item.lineTotal,
  ]),
);

sql += insert(
  "messages",
  ["id", "name", "email", "phone", "subject", "message", "status", "created_at"],
  mockMessages.map((m) => [m.id, m.name, m.email, m.phone, null, m.message, m.status, m.createdAt]),
);

sql += "PRAGMA foreign_keys = ON;\n";

writeFileSync(new URL("../seed.sql", import.meta.url), sql);
console.log("Wrote seed.sql");
