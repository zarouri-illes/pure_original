import Link from "next/link";
import { prisma } from "@/lib/db";
import { AdminPageHeader } from "@/components/admin/AdminUI";
import { formatDate, formatMoney } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "Customers" };

export default async function AdminCustomersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const customers = await prisma.user.findMany({
    where: {
      role: "CUSTOMER",
      ...(q ? { OR: [{ name: { contains: q } }, { email: { contains: q } }, { phone: { contains: q } }] } : {}),
    },
    include: {
      orders: { select: { grandTotal: true } },
      addresses: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <AdminPageHeader eyebrow="people" title="CUSTOMERS" description="Customer records and order history. Passwords and authentication data are never shown." />
      <form method="get" className="mb-5 flex flex-wrap gap-2">
        <input name="q" defaultValue={q ?? ""} placeholder="Search name, email, phone…" className="field max-w-sm py-2 text-xs" />
        <button className="btn-outline btn-sm">SEARCH</button>
        <Link href="/admin/customers" className="btn-outline btn-sm">CLEAR</Link>
      </form>
      <div className="surface-card overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-xs">
          <thead className="border-b border-line text-[10px] uppercase tracking-wider text-muted">
            <tr><th className="px-4 py-3">Customer</th><th className="px-4 py-3">Phone</th><th className="px-4 py-3">Orders</th><th className="px-4 py-3">Total spend</th><th className="px-4 py-3">Joined</th><th className="px-4 py-3">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {customers.map((customer) => (
              <tr key={customer.id} className="hover:bg-surface/50">
                <td className="px-4 py-3">
                  <Link href={`/admin/customers/${customer.id}`} className="block font-semibold text-chalk hover:text-mustard">{customer.name}</Link>
                  <p className="text-[10px] text-muted">{customer.email}</p>
                </td>
                <td className="px-4 py-3 text-muted">{customer.phone ?? "—"}</td>
                <td className="px-4 py-3 text-muted">{customer.orders.length}</td>
                <td className="px-4 py-3 font-semibold text-mustard">{formatMoney(customer.orders.reduce((sum, order) => sum + order.grandTotal, 0))}</td>
                <td className="px-4 py-3 text-muted">{formatDate(customer.createdAt)}</td>
                <td className="px-4 py-3"><span className={customer.isActive ? "text-success" : "text-danger"}>{customer.isActive ? "Active" : "Disabled"}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        {customers.length === 0 && <p className="p-10 text-center text-sm text-muted">No customers found.</p>}
      </div>
    </>
  );
}
