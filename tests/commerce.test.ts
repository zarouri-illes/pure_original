import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import type { PrismaClient } from "@prisma/client";

process.env.DATABASE_URL = "file:./test.db";

let prisma: PrismaClient;
let createOrderFromCart: typeof import("../src/lib/orders").createOrderFromCart;
let calculateDiscount: typeof import("../src/lib/orders").calculateDiscount;
let updateOrderStatus: typeof import("../src/lib/orders").updateOrderStatus;
let hashPassword: typeof import("../src/lib/auth").hashPassword;
let verifyPassword: typeof import("../src/lib/auth").verifyPassword;
let isAdminRole: typeof import("../src/lib/auth").isAdminRole;

let productId: string;
let variantId: string;
let soldOutId: string;

before(async () => {
  ({ prisma } = await import("../src/lib/db"));
  ({ createOrderFromCart, calculateDiscount, updateOrderStatus } = await import("../src/lib/orders"));
  ({ hashPassword, verifyPassword, isAdminRole } = await import("../src/lib/auth"));

  await prisma.orderStatusEvent.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.stockAdjustment.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.discount.deleteMany();
  await prisma.user.deleteMany();

  const product = await prisma.product.create({
    data: {
      name: "Test Vintage Tee",
      slug: "test-vintage-tee",
      description: "A test piece for the commerce suite.",
      price: 5000,
      condition: "Excellent",
      status: "PUBLISHED",
      sizeMode: "MULTIPLE",
      stockQuantity: 4,
      publishedAt: new Date(),
    },
  });
  const variant = await prisma.productVariant.create({
    data: { productId: product.id, name: "M", stockQuantity: 4 },
  });
  const soldOut = await prisma.product.create({
    data: {
      name: "Test Sold Out Piece",
      slug: "test-sold-out-piece",
      description: "One-of-one item that has sold.",
      price: 9000,
      condition: "Very good",
      status: "PUBLISHED",
      sizeMode: "NONE",
      stockQuantity: 0,
      publishedAt: new Date(),
    },
  });
  await prisma.discount.create({ data: { code: "TEST10", type: "PERCENTAGE", value: 10, isActive: true } });
  await prisma.discount.create({ data: { code: "TESTMIN", type: "PERCENTAGE", value: 20, minimumOrderValue: 20000, isActive: true } });
  productId = product.id;
  variantId = variant.id;
  soldOutId = soldOut.id;
});

after(async () => {
  await prisma.$disconnect();
});

test("checkout totals, snapshots, stock and cart clearing", async () => {
  const cart = await prisma.cart.create({ data: { guestToken: `test-${Date.now()}` } });
  await prisma.cartItem.create({ data: { cartId: cart.id, productId, variantId, quantity: 2 } });

  const order = await createOrderFromCart({
    cartId: cart.id,
    userId: null,
    customerName: "Test Buyer",
    customerEmail: "buyer@example.com",
    customerPhone: "123456789",
    shippingAddress: "1 Test Road, Tunis",
    paymentMethod: "COD",
  });

  assert.match(order.orderNumber, /^PO-\d{8}-\d{4}$/);
  assert.equal(order.grandTotal, 5000 * 2 + 800);
  const variant = await prisma.productVariant.findUniqueOrThrow({ where: { id: variantId } });
  assert.equal(variant.stockQuantity, 2);
  assert.equal(await prisma.cartItem.count({ where: { cartId: cart.id } }), 0);
  const item = await prisma.orderItem.findFirstOrThrow({ where: { orderId: order.orderId } });
  assert.equal(item.productNameSnapshot, "Test Vintage Tee");
  assert.equal(item.variantNameSnapshot, "M");
  assert.equal(item.lineTotal, 10000);
  const event = await prisma.orderStatusEvent.findFirstOrThrow({ where: { orderId: order.orderId } });
  assert.equal(event.toStatus, "PENDING");
});

test("a sold-out one-of-one item cannot be ordered and stock never goes negative", async () => {
  const cart = await prisma.cart.create({ data: { guestToken: `oversell-${Date.now()}` } });
  await prisma.cartItem.create({ data: { cartId: cart.id, productId: soldOutId, quantity: 1 } });
  await assert.rejects(
    createOrderFromCart({
      cartId: cart.id,
      userId: null,
      customerName: "Over Seller",
      customerEmail: "over@example.com",
      customerPhone: "123456789",
      shippingAddress: "2 Test Road, Tunis",
      paymentMethod: "COD",
    }),
  );
  const product = await prisma.product.findUniqueOrThrow({ where: { id: soldOutId } });
  assert.equal(product.stockQuantity, 0);
});

test("discount codes are validated on the server", async () => {
  const valid = await calculateDiscount("TEST10", 20000);
  assert.equal(valid.discount, 2000);
  assert.equal(valid.error, null);

  const belowMinimum = await calculateDiscount("TESTMIN", 5000);
  assert.equal(belowMinimum.discount, 0);
  assert.match(String(belowMinimum.error), /Minimum order/);

  const unknown = await calculateDiscount("NOPE", 20000);
  assert.match(String(unknown.error), /Invalid/);
});

test("order status transitions are enforced", async () => {
  const order = await prisma.order.findFirstOrThrow({ where: { customerEmail: "buyer@example.com" } });
  await updateOrderStatus(order.id, "CONFIRMED", null);
  assert.equal((await prisma.order.findUniqueOrThrow({ where: { id: order.id } })).orderStatus, "CONFIRMED");
  await assert.rejects(updateOrderStatus(order.id, "DELIVERED", null));
  const history = await prisma.orderStatusEvent.count({ where: { orderId: order.id } });
  assert.ok(history >= 2);
});

test("passwords are hashed and admin roles are restricted", async () => {
  const hash = await hashPassword("supersecret");
  assert.notEqual(hash, "supersecret");
  assert.equal(await verifyPassword("supersecret", hash), true);
  assert.equal(await verifyPassword("wrong", hash), false);
  assert.equal(isAdminRole("OWNER"), true);
  assert.equal(isAdminRole("MANAGER"), true);
  assert.equal(isAdminRole("CUSTOMER"), false);
});
