import { prisma } from "@/lib/db";
import { AdminPageHeader } from "@/components/admin/AdminUI";
import { DiscountManager } from "@/components/admin/DiscountManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "Promotions" };

export default async function AdminDiscountsPage() {
  const discounts = await prisma.discount.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <AdminPageHeader eyebrow="promotions" title="DISCOUNTS" description="Codes are validated on the server at checkout — dates, limits and minimum spend all apply." />
      <DiscountManager discounts={discounts.map((discount) => ({
        id: discount.id,
        code: discount.code,
        description: discount.description,
        type: discount.type,
        value: discount.value,
        minimumOrderValue: discount.minimumOrderValue,
        usageLimit: discount.usageLimit,
        usedCount: discount.usedCount,
        startsAt: discount.startsAt?.toISOString() ?? null,
        expiresAt: discount.expiresAt?.toISOString() ?? null,
        isActive: discount.isActive,
      }))} />
    </>
  );
}
