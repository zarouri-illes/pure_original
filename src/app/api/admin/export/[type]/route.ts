import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

function escape(value: unknown) {
  const text = value === null || value === undefined ? "" : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

function csv(rows: unknown[][]) {
  return rows.map((row) => row.map(escape).join(",")).join("\n");
}

export async function GET(_request: Request, { params }: { params: Promise<{ type: string }> }) {
  const session = await getAdminSession();
  if (!session) return new NextResponse("Unauthorised", { status: 401 });
  const { type } = await params;

  let content = "";
  let filename = type;

  if (type === "inventory") {
    const products = await prisma.product.findMany({
      include: { variants: true, category: true },
      orderBy: { name: "asc" },
    });
    content = csv([
      ["Name", "SKU", "Category", "Status", "Stock", "Size mode", "Price"],
      ...products.map((product) => [
        product.name, product.sku, product.category?.name, product.status,
        product.sizeMode === "MULTIPLE" ? product.variants.reduce((sum, v) => sum + v.stockQuantity, 0) : product.stockQuantity,
        product.sizeMode, (product.price / 100).toFixed(2),
      ]),
    ]);
    filename = "inventory";
  } else if (type === "low-stock") {
    const products = await prisma.product.findMany({
      include: { variants: true },
      orderBy: { name: "asc" },
    });
    const low = products.filter((product) => {
      const stock = product.sizeMode === "MULTIPLE" ? product.variants.reduce((sum, v) => sum + v.stockQuantity, 0) : product.stockQuantity;
      return stock <= product.lowStockThreshold;
    });
    content = csv([
      ["Name", "SKU", "Stock", "Threshold", "Status"],
      ...low.map((product) => [
        product.name, product.sku,
        product.sizeMode === "MULTIPLE" ? product.variants.reduce((sum, v) => sum + v.stockQuantity, 0) : product.stockQuantity,
        product.lowStockThreshold,
        product.sizeMode === "MULTIPLE" ? product.variants.reduce((sum, v) => sum + v.stockQuantity, 0) <= 0 ? "Out of stock" : "Low" : product.stockQuantity <= 0 ? "Out of stock" : "Low",
      ]),
    ]);
    filename = "low-stock";
  } else if (type === "best-sellers") {
    const items = await prisma.orderItem.findMany();
    const excluded = await prisma.order.findMany({ where: { OR: [{ orderStatus: "CANCELLED" }, { orderStatus: "RETURNED" }] }, select: { id: true } });
    const excludedIds = new Set(excluded.map((order) => order.id));
    const map = new Map<string, { name: string; qty: number; value: number }>();
    for (const item of items) {
      const order = await prisma.order.findUnique({ where: { id: item.orderId }, select: { orderStatus: true } });
      if (!order || excludedIds.has(item.orderId)) continue;
      const current = map.get(item.productId ?? item.productNameSnapshot) ?? { name: item.productNameSnapshot, qty: 0, value: 0 };
      current.qty += item.quantity;
      current.value += item.lineTotal;
      map.set(item.productId ?? item.productNameSnapshot, current);
    }
    content = csv([
      ["Product", "Units sold", "Gross value"],
      ...Array.from(map.values()).sort((a, b) => b.qty - a.qty).map((entry) => [entry.name, entry.qty, (entry.value / 100).toFixed(2)]),
    ]);
    filename = "best-sellers";
  } else if (type === "customers") {
    const customers = await prisma.user.findMany({ where: { role: "CUSTOMER" }, include: { orders: true }, orderBy: { createdAt: "desc" } });
    content = csv([
      ["Name", "Email", "Phone", "Orders", "Total spend"],
      ...customers.map((customer) => [customer.name, customer.email, customer.phone, customer.orders.length, (customer.orders.reduce((sum, order) => sum + order.grandTotal, 0) / 100).toFixed(2)]),
    ]);
    filename = "customers";
  } else {
    return new NextResponse("Unknown report", { status: 404 });
  }

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="pure-original-${filename}-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
