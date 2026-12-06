import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

function escape(value: unknown) {
  const text = value === null || value === undefined ? "" : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) return new NextResponse("Unauthorised", { status: 401 });

  const orders = await prisma.order.findMany({ orderBy: { createdAt: "desc" }, include: { _count: { select: { items: true } } } });
  const header = ["Order number", "Date", "Customer", "Email", "Phone", "Subtotal", "Shipping", "Discount", "Total", "Currency", "Payment method", "Payment status", "Order status", "Items"];
  const lines = orders.map((order) => [
    order.orderNumber,
    order.createdAt.toISOString(),
    order.customerName,
    order.customerEmail,
    order.customerPhone,
    (order.subtotal / 100).toFixed(2),
    (order.shippingCost / 100).toFixed(2),
    (order.discountTotal / 100).toFixed(2),
    (order.grandTotal / 100).toFixed(2),
    order.currency,
    order.paymentMethod,
    order.paymentStatus,
    order.orderStatus,
    order._count.items,
  ].map(escape).join(","));

  const csv = [header.map(escape).join(","), ...lines].join("\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="pure-original-orders-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
