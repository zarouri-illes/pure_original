import Link from "next/link";
import { Download, FileSpreadsheet } from "lucide-react";
import { prisma } from "@/lib/db";
import { AdminPageHeader, Panel, BarList, EmptyPanel } from "@/components/admin/AdminUI";
import { formatMoney } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "Reports" };

const exports = [
  { type: "inventory", title: "Inventory status", text: "All products with stock, status and price." },
  { type: "low-stock", title: "Low-stock report", text: "Products at or below their alert threshold." },
  { type: "best-sellers", title: "Best-selling products", text: "Units sold and gross value, excluding cancelled orders." },
  { type: "customers", title: "Customer order history", text: "Order counts and total spend. No authentication data." },
];

export default async function AdminReportsPage() {
  const products = await prisma.product.findMany({ include: { variants: true }, orderBy: { name: "asc" } });
  const low = products.filter((product) => {
    const stock = product.sizeMode === "MULTIPLE" ? product.variants.reduce((sum, v) => sum + v.stockQuantity, 0) : product.stockQuantity;
    return stock <= product.lowStockThreshold;
  }).slice(0, 6).map((product) => ({
    label: product.name,
    value: product.sizeMode === "MULTIPLE" ? product.variants.reduce((sum, v) => sum + v.stockQuantity, 0) : product.stockQuantity,
  }));

  return (
    <>
      <AdminPageHeader eyebrow="insights" title="REPORTS & EXPORTS" description="Download CSV files for inventory, sales and customers. Exports respect admin access." />
      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        <Panel title="CSV EXPORTS" subtitle="Ready to download">
          <div className="grid gap-3 sm:grid-cols-2">
            {exports.map((item) => (
              <a key={item.type} href={`/api/admin/export/${item.type}`} className="group flex items-start gap-3 border border-line p-4 transition-colors hover:border-mustard">
                <FileSpreadsheet size={20} className="mt-0.5 shrink-0 text-mustard" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-chalk group-hover:text-mustard">{item.title}</p>
                  <p className="mt-1 text-[11px] text-muted">{item.text}</p>
                </div>
                <Download size={16} className="text-muted group-hover:text-mustard" />
              </a>
            ))}
          </div>
          <p className="mt-5 text-[11px] text-muted">Order export is also available on the Orders page.</p>
        </Panel>
        <Panel title="STOCK WATCH" subtitle="Products needing attention">
          {low.length ? <BarList items={low} /> : <EmptyPanel text="All stock levels are healthy." />}
        </Panel>
      </div>
    </>
  );
}
