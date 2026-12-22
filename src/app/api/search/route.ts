import { NextResponse } from "next/server";
import { getProducts, totalStock } from "@/lib/products";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() ?? "";
  if (query.length < 2) {
    return NextResponse.json({ products: [] });
  }
  try {
    const { products } = await getProducts({ search: query, perPage: 8 });
    return NextResponse.json({
      products: products.map((product) => ({
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: product.images[0]?.imageUrl ?? "/images/products/rack-neutral.jpg",
        category: product.category?.name ?? null,
        stock: totalStock(product),
      })),
    });
  } catch (error) {
    console.error("[api/search] failed:", error);
    return NextResponse.json({ products: [] }, { status: 500 });
  }
}
