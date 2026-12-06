import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getCartDetails } from "@/lib/cart";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  const details = await getCartDetails(session?.userId ?? null);
  return NextResponse.json({
    count: details.count,
    subtotal: details.subtotal,
    issues: details.issues,
    items: details.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      productName: item.productName,
      productSlug: item.productSlug,
      image: item.image,
      variantName: item.variantName,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      lineTotal: item.lineTotal,
      stock: item.stock,
      available: item.available,
      exceedsStock: item.exceedsStock,
    })),
  });
}
