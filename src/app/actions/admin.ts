"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getAdminSession, hashPassword } from "@/lib/auth";
import { productSchema, categorySchema, collectionSchema, discountSchema, fieldErrors } from "@/lib/validation";
import { setSetting } from "@/lib/settings";
import { ALLOWED_TRANSITIONS, ADMIN_ROLES } from "@/lib/constants";
import type { ActionState } from "@/app/actions/auth";

async function guard(roles?: readonly string[]) {
  const session = await getAdminSession();
  if (!session) throw new Error("Unauthorised");
  if (roles && !roles.includes(session.role)) throw new Error("You do not have permission for this action.");
  return session;
}

function log(adminId: string, action: string, entity: string, entityId?: string, details?: string) {
  return prisma.adminLog.create({ data: { adminId, action, entity, entityId, details } });
}

function str(formData: FormData, key: string) {
  return String(formData.get(key) ?? "");
}

function bool(formData: FormData, key: string) {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

function parseVariants(value: string) {
  try {
    const parsed = JSON.parse(value || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveProductAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await guard(["OWNER", "MANAGER"]);
  const id = str(formData, "id");
  const images = JSON.parse(str(formData, "images") || "[]") as { imageUrl: string; altText: string }[];
  const variants = parseVariants(str(formData, "variants"));

  const parsed = productSchema.safeParse({
    name: str(formData, "name"),
    slug: str(formData, "slug"),
    description: str(formData, "description"),
    price: str(formData, "price"),
    compareAtPrice: str(formData, "compareAtPrice"),
    condition: str(formData, "condition"),
    brand: str(formData, "brand"),
    color: str(formData, "color"),
    style: str(formData, "style"),
    tags: str(formData, "tags"),
    categoryId: str(formData, "categoryId"),
    status: str(formData, "status"),
    featured: bool(formData, "featured"),
    sizeMode: str(formData, "sizeMode"),
    stockQuantity: str(formData, "stockQuantity"),
    sku: str(formData, "sku"),
    seoTitle: str(formData, "seoTitle"),
    seoDescription: str(formData, "seoDescription"),
    lowStockThreshold: str(formData, "lowStockThreshold") || "3",
  });
  if (!parsed.success) return { ok: false, errors: fieldErrors(parsed.error) };
  const data = parsed.data;

  if (data.sizeMode === "MULTIPLE" && variants.length === 0) {
    return { ok: false, errors: { variants: "Add at least one size/variant." } };
  }
  if (images.length === 0) return { ok: false, errors: { images: "Add at least one image." } };

  const duplicate = await prisma.product.findFirst({ where: { slug: data.slug, ...(id ? { id: { not: id } } : {}) } });
  if (duplicate) return { ok: false, errors: { slug: "This slug is already in use." } };

  const payload = {
    name: data.name,
    slug: data.slug,
    description: data.description,
    price: data.price,
    compareAtPrice: data.compareAtPrice ? Number(data.compareAtPrice) : null,
    condition: data.condition,
    brand: data.brand || null,
    color: data.color || null,
    style: data.style || null,
    tags: data.tags ?? "",
    categoryId: data.categoryId || null,
    status: data.status,
    featured: data.featured,
    sizeMode: data.sizeMode,
    stockQuantity: data.stockQuantity,
    sku: data.sku || null,
    seoTitle: data.seoTitle || null,
    seoDescription: data.seoDescription || null,
    lowStockThreshold: data.lowStockThreshold ?? 3,
  };

  let productId = id;
  if (id) {
    await prisma.product.update({ where: { id }, data: payload });
  } else {
    const created = await prisma.product.create({
      data: { ...payload, publishedAt: data.status === "PUBLISHED" ? new Date() : null },
    });
    productId = created.id;
  }

  await prisma.productImage.deleteMany({ where: { productId } });
  for (let index = 0; index < images.length; index += 1) {
    await prisma.productImage.create({
      data: {
        productId,
        imageUrl: images[index].imageUrl,
        altText: images[index].altText || data.name,
        sortOrder: index,
        isPrimary: index === 0,
      },
    });
  }

  const keepIds = variants.map((variant: { id?: string }) => variant.id).filter((id): id is string => Boolean(id));
  await prisma.productVariant.deleteMany({ where: { productId, id: { notIn: keepIds } } });
  for (let index = 0; index < variants.length; index += 1) {
    const variant = variants[index];
    const variantData = {
      productId,
      name: variant.name,
      stockQuantity: Number(variant.stockQuantity) || 0,
      priceOverride: variant.priceOverride ? Number(variant.priceOverride) : null,
      sku: variant.sku || null,
      sortOrder: index,
    };
    if (variant.id) {
      await prisma.productVariant.update({ where: { id: variant.id }, data: variantData });
    } else {
      await prisma.productVariant.create({ data: variantData });
    }
  }

  await log(session.userId, id ? "PRODUCT_UPDATE" : "PRODUCT_CREATE", "Product", productId, data.name);
  revalidatePath("/", "layout");
  revalidatePath("/admin/products");
  revalidatePath(`/product/${data.slug}`);
  redirect("/admin/products?saved=1");
}

export async function duplicateProductAction(id: string) {
  const session = await guard(["OWNER", "MANAGER"]);
  const original = await prisma.product.findUnique({ where: { id }, include: { images: true, variants: true } });
  if (!original) return;
  let slug = `${original.slug}-copy`;
  let counter = 1;
  while (await prisma.product.findUnique({ where: { slug } })) {
    counter += 1;
    slug = `${original.slug}-copy-${counter}`;
  }
  const copy = await prisma.product.create({
    data: {
      name: `${original.name} (copy)`,
      slug,
      description: original.description,
      price: original.price,
      compareAtPrice: original.compareAtPrice,
      condition: original.condition,
      brand: original.brand,
      color: original.color,
      style: original.style,
      tags: original.tags,
      categoryId: original.categoryId,
      status: "DRAFT",
      featured: false,
      sizeMode: original.sizeMode,
      stockQuantity: original.stockQuantity,
      sku: original.sku ? `${original.sku}-COPY` : null,
      images: {
        create: original.images.map((image) => ({
          imageUrl: image.imageUrl,
          altText: image.altText,
          sortOrder: image.sortOrder,
          isPrimary: image.isPrimary,
        })),
      },
      variants: {
        create: original.variants.map((variant) => ({
          name: variant.name,
          stockQuantity: variant.stockQuantity,
          priceOverride: variant.priceOverride,
          sku: variant.sku,
          sortOrder: variant.sortOrder,
        })),
      },
    },
  });
  await log(session.userId, "PRODUCT_DUPLICATE", "Product", copy.id, original.name);
  revalidatePath("/admin/products");
  redirect(`/admin/products/${copy.id}`);
}

export async function deleteProductAction(id: string) {
  const session = await guard(["OWNER"]);
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return;
  const relatedOrders = await prisma.orderItem.count({ where: { productId: id } });
  if (relatedOrders > 0) throw new Error("This product has order history. Archive it instead of deleting.");
  await prisma.product.delete({ where: { id } });
  await log(session.userId, "PRODUCT_DELETE", "Product", id, product.name);
  revalidatePath("/", "layout");
  revalidatePath("/admin/products");
}

export async function setProductStatusAction(id: string, status: string) {
  const session = await guard(["OWNER", "MANAGER"]);
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return;
  await prisma.product.update({
    where: { id },
    data: { status, publishedAt: status === "PUBLISHED" ? new Date() : product.publishedAt },
  });
  await log(session.userId, "PRODUCT_STATUS", "Product", id, `${product.name} → ${status}`);
  revalidatePath("/", "layout");
  revalidatePath("/admin/products");
}

export async function toggleFeaturedAction(id: string) {
  const session = await guard(["OWNER", "MANAGER"]);
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return;
  await prisma.product.update({ where: { id }, data: { featured: !product.featured } });
  await log(session.userId, "PRODUCT_FEATURE", "Product", id, product.name);
  revalidatePath("/", "layout");
  revalidatePath("/admin/products");
}

export async function adjustStockAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await guard(["OWNER", "MANAGER"]);
  const productId = str(formData, "productId");
  const variantId = str(formData, "variantId");
  const change = Number(str(formData, "change"));
  const reason = str(formData, "reason").trim();
  if (!Number.isInteger(change) || change === 0) return { ok: false, errors: { change: "Enter a whole number." } };
  if (!reason) return { ok: false, errors: { reason: "Give a reason for the adjustment." } };

  if (variantId) {
    const updated = await prisma.productVariant.updateMany({
      where: { id: variantId, stockQuantity: { gte: -change } },
      data: { stockQuantity: { increment: change } },
    });
    if (updated.count !== 1) return { ok: false, errors: { change: "Stock cannot go below zero." } };
  } else {
    const updated = await prisma.product.updateMany({
      where: { id: productId, stockQuantity: { gte: -change } },
      data: { stockQuantity: { increment: change } },
    });
    if (updated.count !== 1) return { ok: false, errors: { change: "Stock cannot go below zero." } };
  }
  await prisma.stockAdjustment.create({
    data: { productId, variantId: variantId || null, quantityChange: change, reason, adminUserId: session.userId },
  });
  await log(session.userId, "STOCK_ADJUST", "Product", productId, `${change > 0 ? "+" : ""}${change} · ${reason}`);
  revalidatePath("/admin/inventory");
  revalidatePath("/admin/products");
  revalidatePath("/", "layout");
  return { ok: true, message: "Stock updated." };
}

export async function saveCategoryAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await guard(["OWNER", "MANAGER"]);
  const id = str(formData, "id");
  const parsed = categorySchema.safeParse({
    name: str(formData, "name"),
    slug: str(formData, "slug"),
    description: str(formData, "description"),
    imageUrl: str(formData, "imageUrl"),
    sortOrder: str(formData, "sortOrder") || "0",
    isActive: bool(formData, "isActive"),
  });
  if (!parsed.success) return { ok: false, errors: fieldErrors(parsed.error) };
  const data = parsed.data;
  if (id) {
    await prisma.category.update({ where: { id }, data });
  } else {
    await prisma.category.create({ data });
  }
  await log(session.userId, id ? "CATEGORY_UPDATE" : "CATEGORY_CREATE", "Category", id || undefined, data.name);
  revalidatePath("/", "layout");
  revalidatePath("/admin/categories");
  redirect("/admin/categories?saved=1");
}

export async function toggleCategoryAction(id: string) {
  const session = await guard(["OWNER", "MANAGER"]);
  const category = await prisma.category.findUnique({ where: { id } });
  if (!category) return;
  await prisma.category.update({ where: { id }, data: { isActive: !category.isActive } });
  await log(session.userId, "CATEGORY_TOGGLE", "Category", id, category.name);
  revalidatePath("/", "layout");
  revalidatePath("/admin/categories");
}

export async function deleteCategoryAction(id: string) {
  const session = await guard(["OWNER"]);
  const count = await prisma.product.count({ where: { categoryId: id } });
  if (count > 0) throw new Error("Move or archive the products in this category first.");
  await prisma.category.delete({ where: { id } });
  await log(session.userId, "CATEGORY_DELETE", "Category", id);
  revalidatePath("/", "layout");
  revalidatePath("/admin/categories");
}

export async function saveCollectionAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await guard(["OWNER", "MANAGER"]);
  const id = str(formData, "id");
  const submittedProductIds = formData.getAll("productIds").map(String);
  const parsed = collectionSchema.safeParse({
    name: str(formData, "name"),
    slug: str(formData, "slug"),
    description: str(formData, "description"),
    imageUrl: str(formData, "imageUrl"),
    sortOrder: str(formData, "sortOrder") || "0",
    isActive: bool(formData, "isActive"),
    productIds: submittedProductIds,
  });
  if (!parsed.success) return { ok: false, errors: fieldErrors(parsed.error) };
  const { productIds, ...data } = parsed.data;
  const ids = productIds ?? [];
  let collectionId = id;
  if (id) {
    await prisma.collection.update({ where: { id }, data });
    await prisma.collectionProduct.deleteMany({ where: { collectionId: id } });
  } else {
    const created = await prisma.collection.create({ data });
    collectionId = created.id;
  }
  for (let index = 0; index < ids.length; index += 1) {
    await prisma.collectionProduct.create({ data: { collectionId, productId: ids[index], sortOrder: index } });
  }
  await log(session.userId, id ? "COLLECTION_UPDATE" : "COLLECTION_CREATE", "Collection", collectionId, data.name);
  revalidatePath("/", "layout");
  revalidatePath("/admin/collections");
  redirect("/admin/collections?saved=1");
}

export async function deleteCollectionAction(id: string) {
  const session = await guard(["OWNER"]);
  await prisma.collection.delete({ where: { id } });
  await log(session.userId, "COLLECTION_DELETE", "Collection", id);
  revalidatePath("/", "layout");
  revalidatePath("/admin/collections");
}

export async function saveDiscountAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await guard(["OWNER", "MANAGER"]);
  const id = str(formData, "id");
  const parsed = discountSchema.safeParse({
    code: str(formData, "code").toUpperCase(),
    description: str(formData, "description"),
    type: str(formData, "type"),
    value: str(formData, "value"),
    minimumOrderValue: str(formData, "minimumOrderValue") || "0",
    usageLimit: str(formData, "usageLimit"),
    startsAt: str(formData, "startsAt"),
    expiresAt: str(formData, "expiresAt"),
    isActive: bool(formData, "isActive"),
  });
  if (!parsed.success) return { ok: false, errors: fieldErrors(parsed.error) };
  const data = parsed.data;
  const payload = {
    code: data.code,
    description: data.description || null,
    type: data.type,
    value: data.value,
    minimumOrderValue: data.minimumOrderValue ?? 0,
    usageLimit: data.usageLimit ? Number(data.usageLimit) : null,
    startsAt: data.startsAt ? new Date(data.startsAt) : null,
    expiresAt: data.expiresAt ? new Date(data.expiresAt) : null,
    isActive: data.isActive,
  };
  if (id) await prisma.discount.update({ where: { id }, data: payload });
  else await prisma.discount.create({ data: payload });
  await log(session.userId, id ? "DISCOUNT_UPDATE" : "DISCOUNT_CREATE", "Discount", id || undefined, data.code);
  revalidatePath("/admin/discounts");
  redirect("/admin/discounts?saved=1");
}

export async function toggleDiscountAction(id: string) {
  const session = await guard(["OWNER", "MANAGER"]);
  const discount = await prisma.discount.findUnique({ where: { id } });
  if (!discount) return;
  await prisma.discount.update({ where: { id }, data: { isActive: !discount.isActive } });
  await log(session.userId, "DISCOUNT_TOGGLE", "Discount", id, discount.code);
  revalidatePath("/admin/discounts");
}

export async function updateOrderStatusAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await guard(["OWNER", "MANAGER", "STAFF"]);
  const orderId = str(formData, "orderId");
  const next = str(formData, "status");
  const override = bool(formData, "override");
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order) return { ok: false, errors: { form: "Order not found." } };
  if (!override && !ALLOWED_TRANSITIONS[order.orderStatus]?.includes(next)) {
    return { ok: false, errors: { form: `Cannot move from ${order.orderStatus} to ${next} without an override.` } };
  }
  await prisma.order.update({ where: { id: orderId }, data: { orderStatus: next } });
  await prisma.orderStatusEvent.create({
    data: { orderId, fromStatus: order.orderStatus, toStatus: next, note: str(formData, "note") || null, adminId: session.userId },
  });
  await log(session.userId, "ORDER_STATUS", "Order", orderId, `${order.orderStatus} → ${next}`);
  revalidatePath("/admin/orders");
  revalidatePath(`/admin/orders/${orderId}`);
  revalidatePath(`/account/orders/${orderId}`);
  return { ok: true, message: "Order status updated." };
}

export async function cancelOrderAction(orderId: string) {
  const session = await guard(["OWNER", "MANAGER"]);
  const order = await prisma.order.findUnique({ where: { id: orderId }, include: { items: true } });
  if (!order) return;
  if (["CANCELLED", "DELIVERED", "RETURNED"].includes(order.orderStatus)) return;
  await prisma.$transaction(async (tx) => {
    await tx.order.update({ where: { id: orderId }, data: { orderStatus: "CANCELLED", paymentStatus: "REFUNDED" } });
    await tx.orderStatusEvent.create({
      data: { orderId, fromStatus: order.orderStatus, toStatus: "CANCELLED", note: "Order cancelled", adminId: session.userId },
    });
    for (const item of order.items) {
      if (!item.productId) continue;
      if (item.variantId) {
        await tx.productVariant.update({ where: { id: item.variantId }, data: { stockQuantity: { increment: item.quantity } } });
      } else {
        await tx.product.update({ where: { id: item.productId }, data: { stockQuantity: { increment: item.quantity } } });
      }
      await tx.stockAdjustment.create({
        data: { productId: item.productId, variantId: item.variantId, quantityChange: item.quantity, reason: `Cancelled order ${order.orderNumber}`, adminUserId: session.userId },
      });
    }
  });
  await log(session.userId, "ORDER_CANCEL", "Order", orderId, order.orderNumber);
  revalidatePath("/admin/orders");
  revalidatePath("/admin/inventory");
  revalidatePath("/", "layout");
}

export async function updateOrderNoteAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await guard(["OWNER", "MANAGER", "STAFF"]);
  const orderId = str(formData, "orderId");
  await prisma.order.update({ where: { id: orderId }, data: { internalNote: str(formData, "internalNote") } });
  await log(session.userId, "ORDER_NOTE", "Order", orderId);
  revalidatePath(`/admin/orders/${orderId}`);
  return { ok: true, message: "Note saved." };
}

export async function updatePaymentStatusAction(orderId: string, status: string) {
  const session = await guard(["OWNER", "MANAGER"]);
  await prisma.order.update({ where: { id: orderId }, data: { paymentStatus: status } });
  await log(session.userId, "PAYMENT_STATUS", "Order", orderId, status);
  revalidatePath(`/admin/orders/${orderId}`);
  revalidatePath("/admin/orders");
}

export async function saveCustomerNoteAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await guard(["OWNER", "MANAGER"]);
  const userId = str(formData, "userId");
  const existing = await prisma.user.findUnique({ where: { id: userId } });
  if (!existing) return { ok: false, errors: { form: "Customer not found." } };
  await log(session.userId, "CUSTOMER_NOTE", "Customer", userId, str(formData, "note"));
  revalidatePath(`/admin/customers/${userId}`);
  return { ok: true, message: "Note recorded." };
}

export async function saveSettingAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await guard(["OWNER"]);
  const key = str(formData, "key");
  const group = str(formData, "group");
  const value = str(formData, "value");
  try {
    const parsed = JSON.parse(value);
    await setSetting(key, parsed, group);
  } catch {
    return { ok: false, errors: { value: "Enter valid JSON." } };
  }
  await log(session.userId, "SETTING_UPDATE", "Setting", undefined, key);
  revalidatePath("/", "layout");
  revalidatePath("/admin/content");
  revalidatePath("/admin/settings");
  return { ok: true, message: "Settings saved." };
}

export async function markMessageAction(id: string, status: string) {
  await guard(["OWNER", "MANAGER", "STAFF"]);
  await prisma.contactMessage.update({ where: { id }, data: { status } });
  revalidatePath("/admin/messages");
}

export async function deleteMessageAction(id: string) {
  await guard(["OWNER"]);
  await prisma.contactMessage.delete({ where: { id } });
  revalidatePath("/admin/messages");
}

export async function createTeamMemberAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await guard(["OWNER"]);
  const name = str(formData, "name");
  const email = str(formData, "email").toLowerCase();
  const password = str(formData, "password");
  const role = str(formData, "role");
  if (name.length < 2 || !email.includes("@") || password.length < 8 || !ADMIN_ROLES.includes(role as (typeof ADMIN_ROLES)[number])) {
    return { ok: false, errors: { form: "Provide a name, valid email, password of at least 8 characters and a valid role." } };
  }
  if (await prisma.user.findUnique({ where: { email } })) return { ok: false, errors: { email: "That email is already registered." } };
  await prisma.user.create({ data: { name, email, passwordHash: await hashPassword(password), role } });
  await log(session.userId, "TEAM_CREATE", "User", undefined, `${name} (${role})`);
  revalidatePath("/admin/team");
  return { ok: true, message: "Team member created." };
}

export async function setUserActiveAction(id: string) {
  const session = await guard(["OWNER"]);
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user || user.id === session.userId) return;
  await prisma.user.update({ where: { id }, data: { isActive: !user.isActive } });
  await log(session.userId, "USER_ACTIVE", "User", id, `${user.name} → ${!user.isActive}`);
  revalidatePath("/admin/team");
  revalidatePath("/admin/customers");
}
