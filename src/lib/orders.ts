import { prisma } from "@/lib/db";
import { getStoreSettings } from "@/lib/settings";
import { ACTIVE_ORDER_STATUSES, ALLOWED_TRANSITIONS } from "@/lib/constants";

export type CheckoutInput = {
  cartId: string;
  userId: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  paymentMethod: string;
  customerNote?: string;
  discountCode?: string;
};

export type CheckoutResult = {
  orderId: string;
  orderNumber: string;
  grandTotal: number;
};

async function generateOrderNumber(prefix: string) {
  const now = new Date();
  const date = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const count = await prisma.order.count({ where: { orderNumber: { startsWith: `${prefix}-${date}` } } });
  return `${prefix}-${date}-${String(count + 1).padStart(4, "0")}`;
}

export async function calculateDiscount(code: string | undefined, subtotal: number) {
  if (!code) return { discount: 0, discountId: null, error: null as string | null };
  const discount = await prisma.discount.findUnique({ where: { code: code.trim().toUpperCase() } });
  if (!discount || !discount.isActive) return { discount: 0, discountId: null, error: "Invalid discount code." };
  const now = new Date();
  if (discount.startsAt && discount.startsAt > now) return { discount: 0, discountId: null, error: "This code is not active yet." };
  if (discount.expiresAt && discount.expiresAt < now) return { discount: 0, discountId: null, error: "This code has expired." };
  if (discount.usageLimit !== null && discount.usedCount >= discount.usageLimit) {
    return { discount: 0, discountId: null, error: "This code has reached its usage limit." };
  }
  if (subtotal < discount.minimumOrderValue) {
    return { discount: 0, discountId: null, error: `Minimum order of ${(discount.minimumOrderValue / 100).toFixed(2)} required.` };
  }
  const value =
    discount.type === "PERCENTAGE"
      ? Math.round((subtotal * discount.value) / 100)
      : Math.min(discount.value, subtotal);
  return { discount: value, discountId: discount.id, error: null };
}

export async function createOrderFromCart(input: CheckoutInput): Promise<CheckoutResult> {
  const settings = await getStoreSettings();

  const result = await prisma.$transaction(
    async (tx) => {
      const cart = await tx.cart.findUnique({
        where: { id: input.cartId },
        include: {
          items: {
            include: {
              product: { include: { images: { where: { isPrimary: true }, take: 1 } } },
              variant: true,
            },
          },
        },
      });
      if (!cart || cart.items.length === 0) throw new Error("Your cart is empty.");

      for (const item of cart.items) {
        if (item.product.status !== "PUBLISHED") {
          throw new Error(`${item.product.name} is no longer available.`);
        }
        const stock =
          item.product.sizeMode === "MULTIPLE"
            ? item.variant?.stockQuantity ?? 0
            : item.product.stockQuantity;
        if (item.quantity > stock) {
          throw new Error(`Only ${stock} of ${item.product.name} available. Please update your cart.`);
        }
      }

      const subtotal = cart.items.reduce((sum, item) => {
        const unit = item.variant?.priceOverride ?? item.product.price;
        return sum + unit * item.quantity;
      }, 0);

      const discountInfo = await calculateDiscount(input.discountCode, subtotal);
      if (discountInfo.error) throw new Error(discountInfo.error);

      const shippingCost =
        subtotal >= settings.freeShippingThreshold && settings.freeShippingThreshold > 0
          ? 0
          : settings.shippingFlatRate;
      const grandTotal = Math.max(0, subtotal + shippingCost - discountInfo.discount);

      const orderNumber = await generateOrderNumber(settings.orderNumberPrefix);

      const order = await tx.order.create({
        data: {
          orderNumber,
          userId: input.userId,
          customerName: input.customerName.trim(),
          customerEmail: input.customerEmail.trim().toLowerCase(),
          customerPhone: input.customerPhone.trim(),
          shippingAddress: input.shippingAddress.trim(),
          subtotal,
          shippingCost,
          discountTotal: discountInfo.discount,
          discountCode: input.discountCode?.trim().toUpperCase() || null,
          grandTotal,
          currency: settings.currency,
          paymentMethod: input.paymentMethod,
          paymentStatus: input.paymentMethod === "COD" ? "PENDING" : "PENDING",
          orderStatus: "PENDING",
          customerNote: input.customerNote?.trim() || null,
          items: {
            create: cart.items.map((item) => ({
              productId: item.productId,
              variantId: item.variantId,
              productNameSnapshot: item.product.name,
              productImageSnapshot: item.product.images[0]?.imageUrl ?? null,
              variantNameSnapshot: item.variant?.name ?? null,
              unitPrice: item.variant?.priceOverride ?? item.product.price,
              quantity: item.quantity,
              lineTotal: (item.variant?.priceOverride ?? item.product.price) * item.quantity,
            })),
          },
          statusHistory: {
            create: { fromStatus: null, toStatus: "PENDING", note: "Order placed" },
          },
        },
      });

      for (const item of cart.items) {
        if (item.product.sizeMode === "MULTIPLE" && item.variantId) {
          const updated = await tx.productVariant.updateMany({
            where: { id: item.variantId, stockQuantity: { gte: item.quantity } },
            data: { stockQuantity: { decrement: item.quantity } },
          });
          if (updated.count !== 1) throw new Error(`${item.product.name} just sold out. Please review your cart.`);
          await tx.stockAdjustment.create({
            data: {
              productId: item.productId,
              variantId: item.variantId,
              quantityChange: -item.quantity,
              reason: `Order ${orderNumber}`,
            },
          });
        } else {
          const updated = await tx.product.updateMany({
            where: { id: item.productId, stockQuantity: { gte: item.quantity } },
            data: { stockQuantity: { decrement: item.quantity } },
          });
          if (updated.count !== 1) throw new Error(`${item.product.name} just sold out. Please review your cart.`);
          await tx.stockAdjustment.create({
            data: {
              productId: item.productId,
              quantityChange: -item.quantity,
              reason: `Order ${orderNumber}`,
            },
          });
        }
      }

      if (discountInfo.discountId) {
        await tx.discount.update({
          where: { id: discountInfo.discountId },
          data: { usedCount: { increment: 1 } },
        });
      }

      await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
      return { orderId: order.id, orderNumber, grandTotal };
    },
    { timeout: 15000 },
  );

  return result;
}

export async function updateOrderStatus(
  orderId: string,
  nextStatus: string,
  adminId: string | null,
  note?: string,
  force = false,
) {
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order) throw new Error("Order not found.");
  if (!ACTIVE_ORDER_STATUSES.includes(order.orderStatus as (typeof ACTIVE_ORDER_STATUSES)[number])) {
    if (!force) throw new Error("This order is closed and cannot be changed.");
  }
  if (!force && !ALLOWED_TRANSITIONS[order.orderStatus]?.includes(nextStatus)) {
    throw new Error(`Cannot move from ${order.orderStatus} to ${nextStatus}.`);
  }
  await prisma.$transaction([
    prisma.order.update({
      where: { id: orderId },
      data: { orderStatus: nextStatus, internalNote: note?.trim() ? note.trim() : order.internalNote },
    }),
    prisma.orderStatusEvent.create({
      data: {
        orderId,
        fromStatus: order.orderStatus,
        toStatus: nextStatus,
        note: note?.trim() || null,
        adminId,
      },
    }),
  ]);
}
