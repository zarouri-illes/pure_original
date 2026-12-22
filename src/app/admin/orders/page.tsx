import { getAdminOrders } from "@/lib/admin-data";
import { OrdersTable } from "@/components/admin/OrdersTable";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const orders = await getAdminOrders();
  return <OrdersTable orders={orders} />;
}
