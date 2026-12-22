"use server";

import { eq, inArray } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDbAsync } from "@/db";
import {
  orderItems as orderItemsTable,
  orders as ordersTable,
  products as productsTable,
  variants as variantsTable,
} from "@/db/schema";
import { checkoutSchema } from "@/lib/validation";
import { getStoreSettings } from "@/lib/settings";

export type CheckoutActionState = {
  ok: boolean;
  message: string;
  orderId?: string;
  orderNumber?: string;
};

export async function createOrder(input: unknown): Promise<CheckoutActionState> {
  const parsed = checkoutSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Vérifie les informations de livraison." };
  }
  const data = parsed.data;

  try {
    const settings = await getStoreSettings();
    if (!settings.codEnabled) {
      return { ok: false, message: "Le paiement à la livraison est désactivé pour le moment." };
    }

    const db = await getDbAsync();
    const productIds = Array.from(new Set(data.items.map((item) => item.productId)));
    const productRows = await db.select().from(productsTable).where(inArray(productsTable.id, productIds));
    const productsById = new Map(productRows.map((product) => [product.id, product]));

    const variantIds = data.items.map((item) => item.variantId).filter((id): id is string => Boolean(id));
    const variantRows = variantIds.length ? await db.select().from(variantsTable).where(inArray(variantsTable.id, variantIds)) : [];
    const variantsById = new Map(variantRows.map((variant) => [variant.id, variant]));

    const lines: {
      productId: string;
      variantId: string | null;
      productName: string;
      variantName: string | null;
      unitPrice: number;
      quantity: number;
      lineTotal: number;
    }[] = [];

    for (const item of data.items) {
      const product = productsById.get(item.productId);
      if (!product) return { ok: false, message: "Un produit de votre panier n'existe plus." };
      if (product.status !== "PUBLISHED") return { ok: false, message: `« ${product.name} » n'est plus disponible.` };

      let variantName: string | null = null;
      let unitPrice = product.price;
      let availableStock = product.stockQuantity;

      if (product.sizeMode === "MULTIPLE") {
        const variant = item.variantId ? variantsById.get(item.variantId) : null;
        if (!variant || variant.productId !== product.id || !variant.isActive) {
          return { ok: false, message: `Choisis une taille valide pour « ${product.name} ».` };
        }
        variantName = variant.name;
        unitPrice = variant.priceOverride ?? product.price;
        availableStock = variant.stockQuantity;
      } else if (product.sizeMode === "SINGLE") {
        variantName = product.singleSize;
      }

      if (availableStock < item.quantity) {
        return {
          ok: false,
          message: `Stock insuffisant pour « ${product.name}${variantName ? ` (${variantName})` : ""} » : ${Math.max(availableStock, 0)} restant(s).`,
        };
      }

      lines.push({
        productId: product.id,
        variantId: product.sizeMode === "MULTIPLE" ? item.variantId ?? null : null,
        productName: product.name,
        variantName,
        unitPrice,
        quantity: item.quantity,
        lineTotal: unitPrice * item.quantity,
      });
    }

    const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
    const shippingTotal = settings.freeShippingThreshold > 0 && subtotal >= settings.freeShippingThreshold ? 0 : settings.shippingFlatRate;
    const total = subtotal + shippingTotal;
    const now = new Date().toISOString();
    const orderId = crypto.randomUUID();
    const prefix = settings.orderNumberPrefix || "PO";
    const datePart = now.slice(0, 10).replace(/-/g, "");
    const orderNumber = `${prefix}-${datePart}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;

    await db.insert(ordersTable).values({
      id: orderId,
      orderNumber,
      status: "PENDING",
      paymentMethod: "COD",
      paymentStatus: "PENDING",
      subtotal,
      shippingTotal,
      discountTotal: 0,
      total,
      customerName: data.customerName,
      customerEmail: data.customerEmail || "",
      customerPhone: data.customerPhone,
      wilaya: data.wilaya,
      address: data.shippingAddress,
      customerNote: data.customerNote || null,
      discountCode: data.discountCode || null,
      createdAt: now,
      updatedAt: now,
    });

    await db.insert(orderItemsTable).values(
      lines.map((line) => ({
        id: crypto.randomUUID(),
        orderId,
        productId: line.productId,
        variantId: line.variantId,
        productName: line.productName,
        variantName: line.variantName,
        unitPrice: line.unitPrice,
        quantity: line.quantity,
        lineTotal: line.lineTotal,
      })),
    );

    for (const line of lines) {
      if (!line.variantId) continue;
      const variant = variantsById.get(line.variantId);
      if (!variant) continue;
      await db
        .update(variantsTable)
        .set({ stockQuantity: Math.max(0, variant.stockQuantity - line.quantity) })
        .where(eq(variantsTable.id, variant.id));
    }

    const quantityByProduct = new Map<string, number>();
    for (const line of lines) {
      quantityByProduct.set(line.productId, (quantityByProduct.get(line.productId) ?? 0) + line.quantity);
    }
    for (const [productId, orderedQuantity] of quantityByProduct) {
      const product = productsById.get(productId);
      if (!product) continue;
      await db
        .update(productsTable)
        .set({ stockQuantity: Math.max(0, product.stockQuantity - orderedQuantity), updatedAt: now })
        .where(eq(productsTable.id, product.id));
    }

    revalidatePath("/", "layout");
    revalidatePath("/admin/orders");
    revalidatePath("/admin");
    return { ok: true, message: "Commande enregistrée.", orderId, orderNumber };
  } catch (error) {
    console.error("[checkout] create order failed:", error);
    return { ok: false, message: "Impossible d'enregistrer la commande pour le moment." };
  }
}
