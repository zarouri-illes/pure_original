import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() ?? "";
  if (q.length < 2) return NextResponse.json({ products: [] });

  const products = await prisma.product.findMany({
    where: {
      status: "PUBLISHED",
      OR: [
        { name: { contains: q } },
        { description: { contains: q } },
        { tags: { contains: q } },
        { brand: { contains: q } },
        { category: { name: { contains: q } } },
      ],
    },
    include: { images: { where: { isPrimary: true }, take: 1 }, category: true },
    orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
    take: 6,
  });

  return NextResponse.json({
    products: products.map((product) => ({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.images[0]?.imageUrl ?? "/images/products/tees-folded.jpg",
      category: product.category?.name ?? null,
      stock: product.stockQuantity,
    })),
  });
}
