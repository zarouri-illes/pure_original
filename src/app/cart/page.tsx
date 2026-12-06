import { getCartDetails } from "@/lib/cart";
import { getSession } from "@/lib/auth";
import { getStoreSettings } from "@/lib/settings";
import { Breadcrumbs } from "@/components/store/SectionHeading";
import { CartView } from "@/components/store/CartView";

export const dynamic = "force-dynamic";
export const metadata = { title: "Your bag" };

export default async function CartPage() {
  const session = await getSession();
  const [details, settings] = await Promise.all([
    getCartDetails(session?.userId ?? null),
    getStoreSettings(),
  ]);

  return (
    <div className="site-container pb-12">
      <Breadcrumbs items={[{ label: "Your bag" }]} />
      <div className="mb-10">
        <p className="eyebrow">almost yours</p>
        <h1 className="display mt-2 text-5xl underline-mark inline-block sm:text-7xl">YOUR BAG</h1>
      </div>
      <CartView
        items={details.items}
        subtotal={details.subtotal}
        issues={details.issues}
        currency={settings.currency}
        freeShippingThreshold={settings.freeShippingThreshold}
        flatRate={settings.shippingFlatRate}
      />
    </div>
  );
}
