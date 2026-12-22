"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import type { z } from "zod";
import { getDbAsync } from "@/db";
import {
  categories as categoriesTable,
  productImages as productImagesTable,
  products as productsTable,
  variants as variantsTable,
} from "@/db/schema";
import { fieldErrors, productSchema } from "@/lib/validation";

export type ProductActionState = {
  ok: boolean;
  message?: string;
  id?: string;
  fieldErrors?: Record<string, string>;
};

type ProductData = z.infer<typeof productSchema>;

function parseSizes(value?: string) {
  return Array.from(new Set((value ?? "").split(",").map((size) => size.trim()).filter(Boolean)));
}

function resolveVariantEntries(data: ProductData) {
  if (data.sizeMode !== "MULTIPLE") return [] as { name: string; stockQuantity: number }[];
  if (data.variants?.length) {
    const seen = new Set<string>();
    return data.variants.filter((variant) => {
      if (seen.has(variant.name)) return false;
      seen.add(variant.name);
      return true;
    });
  }
  const sizes = parseSizes(data.sizes);
  if (!sizes.length) return [] as { name: string; stockQuantity: number }[];
  const base = Math.floor(data.stockQuantity / sizes.length);
  let remainder = data.stockQuantity % sizes.length;
  return sizes.map((name) => {
    const stockQuantity = base + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder -= 1;
    return { name, stockQuantity };
  });
}

function persistedStockQuantity(data: ProductData) {
  if (data.sizeMode !== "MULTIPLE") return data.stockQuantity;
  return resolveVariantEntries(data).reduce((sum, variant) => sum + variant.stockQuantity, 0);
}

function buildVariants(productId: string, data: ProductData) {
  return resolveVariantEntries(data).map((variant, index) => ({
    id: crypto.randomUUID(),
    productId,
    name: variant.name,
    sku: data.sku ? `${data.sku}-${variant.name}` : null,
    priceOverride: null,
    stockQuantity: variant.stockQuantity,
    sortOrder: index + 1,
    isActive: true,
  }));
}

async function resolveCategoryId(
  db: Awaited<ReturnType<typeof getDbAsync>>,
  slug?: string,
): Promise<string | null> {
  if (!slug) return null;
  const rows = await db.select().from(categoriesTable).where(eq(categoriesTable.slug, slug)).limit(1);
  return rows[0]?.id ?? null;
}

async function writeProductRelations(
  db: Awaited<ReturnType<typeof getDbAsync>>,
  productId: string,
  data: ProductData,
) {
  const images = (data.images ?? []).filter(Boolean);
  const variantRows = buildVariants(productId, data);
  await db.delete(productImagesTable).where(eq(productImagesTable.productId, productId));
  await db.delete(variantsTable).where(eq(variantsTable.productId, productId));
  if (images.length) {
    await db.insert(productImagesTable).values(
      images.map((imageUrl, index) => ({
        id: crypto.randomUUID(),
        productId,
        imageUrl,
        altText: data.name,
        sortOrder: index,
        isPrimary: index === 0,
      })),
    );
  }
  if (variantRows.length) {
    await db.insert(variantsTable).values(variantRows);
  }
}

export async function createProduct(input: unknown): Promise<ProductActionState> {
  const parsed = productSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: "Vérifie les champs du produit.", fieldErrors: fieldErrors(parsed.error) };
  }
  const data = parsed.data;

  try {
    const db = await getDbAsync();
    const existingSlug = await db.select({ id: productsTable.id }).from(productsTable).where(eq(productsTable.slug, data.slug)).limit(1);
    if (existingSlug[0]) {
      return { ok: false, message: "Ce slug est déjà utilisé.", fieldErrors: { slug: "Ce slug est déjà utilisé." } };
    }
    const categoryId = await resolveCategoryId(db, data.category);
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    await db.insert(productsTable).values({
      id,
      name: data.name,
      slug: data.slug,
      description: data.description,
      categoryId,
      price: data.price,
      compareAtPrice: typeof data.compareAtPrice === "number" ? data.compareAtPrice : null,
      sku: data.sku || null,
      stockQuantity: persistedStockQuantity(data),
      lowStockThreshold: data.lowStockThreshold ?? 3,
      sizeMode: data.sizeMode,
      singleSize: data.sizeMode === "SINGLE" ? data.singleSize || null : null,
      condition: data.condition,
      brand: data.brand || null,
      color: data.color || null,
      material: data.material || null,
      measurements: data.measurements || null,
      era: data.era || null,
      careNotes: data.careNotes || null,
      status: data.status,
      featured: data.featured ?? false,
      tags: data.tags ?? "",
      publishedAt: data.status === "PUBLISHED" ? now : null,
      createdAt: now,
      updatedAt: now,
    });
    await writeProductRelations(db, id, data);
    revalidatePath("/", "layout");
    return { ok: true, id, message: "Produit créé." };
  } catch (error) {
    console.error("[products] create failed:", error);
    return { ok: false, message: "Impossible de créer le produit pour le moment." };
  }
}

export async function updateProduct(id: string, input: unknown): Promise<ProductActionState> {
  const parsed = productSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: "Vérifie les champs du produit.", fieldErrors: fieldErrors(parsed.error) };
  }
  const data = parsed.data;

  try {
    const db = await getDbAsync();
    const existingRows = await db.select().from(productsTable).where(eq(productsTable.id, id)).limit(1);
    const existing = existingRows[0];
    if (!existing) return { ok: false, message: "Produit introuvable." };

    const existingSlug = await db.select({ id: productsTable.id }).from(productsTable).where(eq(productsTable.slug, data.slug)).limit(1);
    if (existingSlug[0] && existingSlug[0].id !== id) {
      return { ok: false, message: "Ce slug est déjà utilisé.", fieldErrors: { slug: "Ce slug est déjà utilisé." } };
    }

    const categoryId = await resolveCategoryId(db, data.category);
    const now = new Date().toISOString();
    const publishedAt = data.status === "PUBLISHED" ? existing.publishedAt ?? now : existing.publishedAt;
    await db.update(productsTable).set({
      name: data.name,
      slug: data.slug,
      description: data.description,
      categoryId,
      price: data.price,
      compareAtPrice: typeof data.compareAtPrice === "number" ? data.compareAtPrice : null,
      sku: data.sku || null,
      stockQuantity: persistedStockQuantity(data),
      lowStockThreshold: data.lowStockThreshold ?? existing.lowStockThreshold,
      sizeMode: data.sizeMode,
      singleSize: data.sizeMode === "SINGLE" ? data.singleSize || null : null,
      condition: data.condition,
      brand: data.brand || null,
      color: data.color || null,
      material: data.material || null,
      measurements: data.measurements || null,
      era: data.era || null,
      careNotes: data.careNotes || null,
      status: data.status,
      featured: data.featured ?? false,
      tags: data.tags ?? "",
      publishedAt,
      updatedAt: now,
    }).where(eq(productsTable.id, id));

    await writeProductRelations(db, id, data);
    revalidatePath("/", "layout");
    return { ok: true, id, message: "Produit mis à jour." };
  } catch (error) {
    console.error("[products] update failed:", error);
    return { ok: false, message: "Impossible de mettre à jour le produit pour le moment." };
  }
}
