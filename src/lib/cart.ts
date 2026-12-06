import { cookies } from "next/headers";
import { randomUUID } from "crypto";
import { prisma } from "@/lib/db";

const CART_COOKIE = "po_cart";

export type CartWithItems = Awaited<ReturnType<typeof loadCart>>;

async function loadCart(token?: string | null, userId?: string | null) {
  if (!token && !userId) return null;
  return prisma.cart.findFirst({
    where: userId ? { userId } : { guestToken: token ?? "" },
    include: {
      items: {
        include: {
          product: {
            include: { images: { where: { isPrimary: true }, take: 1 } },
          },
          variant: true,
        },
        orderBy: { createdAt: "asc" },
      },
    },
  });
}

export async function getCartToken() {
  return (await cookies()).get(CART_COOKIE)?.value ?? null;
}

export async function getCart(sessionUserId?: string | null) {
  const token = await getCartToken();
  const cart = await loadCart(token, sessionUserId ?? null);
  if (cart) return cart;
  if (sessionUserId) {
    const userCart = await prisma.cart.findFirst({ where: { userId: sessionUserId } });
    if (userCart) return loadCart(null, sessionUserId);
  }
  return null;
}

export async function ensureCart(sessionUserId?: string | null) {
  const jar = await cookies();
  let token = jar.get(CART_COOKIE)?.value ?? null;

  if (sessionUserId) {
    const existing = await prisma.cart.findFirst({ where: { userId: sessionUserId } });
    if (existing) {
      if (token) await mergeGuestCart(token, sessionUserId);
      return existing;
    }
    const created = await prisma.cart.create({ data: { userId: sessionUserId } });
    if (token) await mergeGuestCart(token, sessionUserId);
    return created;
  }

  if (token) {
    const existing = await prisma.cart.findFirst({ where: { guestToken: token } });
    if (existing) return existing;
  }

  token = randomUUID();
  jar.set(CART_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return prisma.cart.create({ data: { guestToken: token } });
}

async function mergeGuestCart(token: string, userId: string) {
  const guest = await prisma.cart.findFirst({
    where: { guestToken: token },
    include: { items: true },
  });
  if (!guest || !guest.items.length) return;
  const userCart = await prisma.cart.findFirst({ where: { userId } });
  if (!userCart) {
    await prisma.cart.update({ where: { id: guest.id }, data: { userId, guestToken: null } });
    return;
  }
  for (const item of guest.items) {
    const existing = await prisma.cartItem.findFirst({
      where: {
        cartId: userCart.id,
        productId: item.productId,
        variantId: item.variantId,
      },
    });
    if (existing) {
      await prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: { increment: item.quantity } },
      });
    } else {
      await prisma.cartItem.create({
        data: {
          cartId: userCart.id,
          productId: item.productId,
          variantId: item.variantId,
          quantity: item.quantity,
        },
      });
    }
  }
  await prisma.cart.delete({ where: { id: guest.id } });
}

export function availableStock(
  product: { stockQuantity: number; sizeMode: string },
  variant: { stockQuantity: number } | null,
) {
  if (product.sizeMode === "MULTIPLE") return variant?.stockQuantity ?? 0;
  return product.stockQuantity;
}

export async function addToCart(
  productId: string,
  variantId: string | null,
  quantity: number,
  sessionUserId?: string | null,
) {
  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: { variants: true },
  });
  if (!product || product.status !== "PUBLISHED") {
    throw new Error("This product is not available.");
  }
  const variant = variantId ? product.variants.find((v) => v.id === variantId) ?? null : null;
  if (variantId && !variant) throw new Error("Selected variation is not available.");

  const stock = availableStock(product, variant);
  if (stock < 1) throw new Error("This item is sold out.");

  const cart = await ensureCart(sessionUserId);
  const existing = await prisma.cartItem.findFirst({
    where: {
      cartId: cart.id,
      productId,
      variantId: variant?.id ?? null,
    },
  });
  const desired = (existing?.quantity ?? 0) + quantity;
  if (desired > stock) {
    throw new Error(`Only ${stock} available${stock === 1 ? "" : "s"}.`);
  }
  if (existing) {
    await prisma.cartItem.update({
      where: { id: existing.id },
      data: { quantity: desired },
    });
  } else {
    await prisma.cartItem.create({
      data: { cartId: cart.id, productId, variantId: variant?.id ?? null, quantity },
    });
  }
  await prisma.cart.update({ where: { id: cart.id }, data: { updatedAt: new Date() } });
  return getCartItemCount(cart.id);
}

export async function getCartItemCount(cartId: string) {
  const result = await prisma.cartItem.aggregate({
    where: { cartId },
    _sum: { quantity: true },
  });
  return result._sum.quantity ?? 0;
}

export async function updateCartItem(itemId: string, quantity: number, sessionUserId?: string | null) {
  const cart = await getCart(sessionUserId);
  if (!cart) return;
  const item = await prisma.cartItem.findFirst({ where: { id: itemId, cartId: cart.id } });
  if (!item) return;
  if (quantity < 1) {
    await prisma.cartItem.delete({ where: { id: itemId } });
    return;
  }
  const product = await prisma.product.findUnique({
    where: { id: item.productId },
    include: { variants: true },
  });
  if (!product) {
    await prisma.cartItem.delete({ where: { id: itemId } });
    return;
  }
  const variant = item.variantId ? product.variants.find((v) => v.id === item.variantId) ?? null : null;
  const stock = availableStock(product, variant);
  const capped = Math.min(quantity, stock);
  if (capped < 1) {
    await prisma.cartItem.delete({ where: { id: itemId } });
    return;
  }
  await prisma.cartItem.update({ where: { id: itemId }, data: { quantity: capped } });
}

export async function removeCartItem(itemId: string, sessionUserId?: string | null) {
  const cart = await getCart(sessionUserId);
  if (!cart) return;
  await prisma.cartItem.deleteMany({ where: { id: itemId, cartId: cart.id } });
}

export async function clearCart(cartId: string) {
  await prisma.cartItem.deleteMany({ where: { cartId } });
}

export async function getCartDetails(sessionUserId?: string | null) {
  const cart = await getCart(sessionUserId);
  if (!cart || cart.items.length === 0) {
    return { cart: null, items: [], count: 0, subtotal: 0, issues: [] as string[] };
  }
  const items = cart.items.map((item) => {
    const stock = availableStock(item.product, item.variant);
    const unitPrice = item.variant?.priceOverride ?? item.product.price;
    return {
      id: item.id,
      productId: item.productId,
      productName: item.product.name,
      productSlug: item.product.slug,
      image: item.product.images[0]?.imageUrl ?? "/images/products/tees-folded.jpg",
      variantName: item.variant?.name ?? null,
      variantId: item.variantId,
      quantity: item.quantity,
      unitPrice,
      lineTotal: unitPrice * item.quantity,
      stock,
      available: item.product.status === "PUBLISHED" && stock > 0,
      exceedsStock: item.quantity > stock,
    };
  });
  const issues: string[] = [];
  for (const item of items) {
    if (!item.available) issues.push(`${item.productName} is no longer available.`);
    else if (item.exceedsStock) issues.push(`Only ${item.stock} of ${item.productName} available.`);
  }
  return {
    cart,
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.filter((i) => i.available).reduce((sum, i) => sum + i.lineTotal, 0),
    issues,
  };
}
