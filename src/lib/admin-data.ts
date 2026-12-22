import { desc, eq } from "drizzle-orm";
import { getDbAsync } from "@/db";
import { messages as messagesTable, orderItems as orderItemsTable, orders as ordersTable } from "@/db/schema";
import { mockMessages, mockOrderItems, mockOrders } from "@/lib/mock-data";

export type AdminOrder = {
  id: string;
  orderNumber: string;
  status: string;
  paymentMethod: string;
  paymentStatus: string;
  subtotal: number;
  shippingTotal: number;
  discountTotal: number;
  total: number;
  createdAt: string;
  updatedAt: string;
  customerName: string;
  email: string;
  phone: string;
  wilaya: string;
  address: string;
  customerNote: string | null;
  discountCode: string | null;
  itemCount: number;
};

export type AdminOrderItem = {
  id: string;
  orderId: string;
  productId: string | null;
  variantId: string | null;
  productName: string;
  variantName: string | null;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
};

export type AdminMessage = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  status: string;
  createdAt: string;
};

type OrderRow = typeof ordersTable.$inferSelect;

function mapOrder(row: OrderRow, itemCount: number): AdminOrder {
  return {
    id: row.id,
    orderNumber: row.orderNumber,
    status: row.status,
    paymentMethod: row.paymentMethod,
    paymentStatus: row.paymentStatus,
    subtotal: row.subtotal,
    shippingTotal: row.shippingTotal,
    discountTotal: row.discountTotal,
    total: row.total,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    customerName: row.customerName,
    email: row.customerEmail,
    phone: row.customerPhone,
    wilaya: row.wilaya ?? "",
    address: row.address,
    customerNote: row.customerNote,
    discountCode: row.discountCode,
    itemCount,
  };
}

function mockAdminOrders(): AdminOrder[] {
  return mockOrders.map((order) => ({
    ...order,
    itemCount: mockOrderItems.filter((item) => item.orderId === order.id).length,
  }));
}

export async function getAdminOrders(): Promise<AdminOrder[]> {
  try {
    const db = await getDbAsync();
    const [rows, items] = await Promise.all([
      db.select().from(ordersTable).orderBy(desc(ordersTable.createdAt)),
      db.select({ orderId: orderItemsTable.orderId }).from(orderItemsTable),
    ]);
    const counts = new Map<string, number>();
    for (const item of items) counts.set(item.orderId, (counts.get(item.orderId) ?? 0) + 1);
    return rows.map((row) => mapOrder(row, counts.get(row.id) ?? 0));
  } catch (error) {
    console.warn("[admin] D1 unavailable for orders, using mock data:", error instanceof Error ? error.message : error);
    return mockAdminOrders();
  }
}

export async function getAdminOrderById(id: string): Promise<AdminOrder | null> {
  try {
    const db = await getDbAsync();
    const rows = await db.select().from(ordersTable).where(eq(ordersTable.id, id)).limit(1);
    const row = rows[0];
    if (!row) return null;
    const items = await db.select({ id: orderItemsTable.id }).from(orderItemsTable).where(eq(orderItemsTable.orderId, id));
    return mapOrder(row, items.length);
  } catch (error) {
    console.warn("[admin] D1 unavailable for order detail, using mock data:", error instanceof Error ? error.message : error);
    return mockAdminOrders().find((order) => order.id === id) ?? null;
  }
}

export async function getAdminOrderItems(orderId: string): Promise<AdminOrderItem[]> {
  try {
    const db = await getDbAsync();
    const rows = await db.select().from(orderItemsTable).where(eq(orderItemsTable.orderId, orderId));
    return rows.map((row) => ({
      id: row.id,
      orderId: row.orderId,
      productId: row.productId,
      variantId: row.variantId,
      productName: row.productName,
      variantName: row.variantName,
      unitPrice: row.unitPrice,
      quantity: row.quantity,
      lineTotal: row.lineTotal,
    }));
  } catch (error) {
    console.warn("[admin] D1 unavailable for order items, using mock data:", error instanceof Error ? error.message : error);
    return mockOrderItems.filter((item) => item.orderId === orderId);
  }
}

export async function getAdminMessages(): Promise<AdminMessage[]> {
  try {
    const db = await getDbAsync();
    const rows = await db.select().from(messagesTable).orderBy(desc(messagesTable.createdAt));
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      phone: row.phone,
      message: row.message,
      status: row.status,
      createdAt: row.createdAt,
    }));
  } catch (error) {
    console.warn("[admin] D1 unavailable for messages, using mock data:", error instanceof Error ? error.message : error);
    return mockMessages.map((message) => ({ ...message, phone: message.phone ?? null }));
  }
}
