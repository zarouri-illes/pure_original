import { prisma } from "@/lib/db";
import { AdminPageHeader } from "@/components/admin/AdminUI";
import { InventoryManager } from "@/components/admin/InventoryManager";
import { formatDateTime } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "Inventory" };

export default async function AdminInventoryPage() {
  const products = await prisma.product.findMany({
    include: {
      images: { where: { isPrimary: true }, take: 1 },
      variants: { orderBy: { sortOrder: "asc" } },
      stockAdjustments: {
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { adminUser: { select: { name: true } } },
      },
    },
    orderBy: { name: "asc" },
  });

  const rows = products.map((product) => ({
    productId: product.id,
    name: product.name,
    image: product.images[0]?.imageUrl ?? null,
    stock: product.sizeMode === "MULTIPLE" ? product.variants.reduce((sum, variant) => sum + variant.stockQuantity, 0) : product.stockQuantity,
    threshold: product.lowStockThreshold,
    sizeMode: product.sizeMode,
    variants: product.variants.map((variant) => ({ id: variant.id, name: variant.name, stock: variant.stockQuantity })),
    recent: product.stockAdjustments.map((adjustment) => ({
      change: adjustment.quantityChange,
      reason: adjustment.reason,
      date: formatDateTime(adjustment.createdAt),
      admin: adjustment.adminUser?.name ?? "System",
    })),
  }));

  return (
    <>
      <AdminPageHeader eyebrow="stock control" title="INVENTORY" description="Track availability, adjust quantities and review every change. Negative stock is blocked." />
      <InventoryManager rows={rows} />
    </>
  );
}
