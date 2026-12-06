import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getCartDetails } from "@/lib/cart";
import { getStoreSettings } from "@/lib/settings";
import { prisma } from "@/lib/db";
import { Breadcrumbs } from "@/components/store/SectionHeading";
import { CheckoutForm } from "@/components/store/CheckoutForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Checkout" };

export default async function CheckoutPage() {
  const session = await getSession();
  const [details, settings] = await Promise.all([
    getCartDetails(session?.userId ?? null),
    getStoreSettings(),
  ]);

  if (!settings.guestCheckout && !session) redirect("/login?next=/checkout");

  if (details.items.length === 0) redirect("/cart");

  let user: { name: string; email: string; phone: string } | null = null;
  if (session) {
    const record = await prisma.user.findUnique({ where: { id: session.userId } });
    if (record) user = { name: record.name, email: record.email, phone: record.phone ?? "" };
  }

  return (
    <div className="site-container pb-12">
      <Breadcrumbs items={[{ label: "Bag", href: "/cart" }, { label: "Checkout" }]} />
      <div className="mb-10">
        <p className="eyebrow">last step</p>
        <h1 className="display mt-2 text-5xl underline-mark inline-block sm:text-7xl">CHECKOUT</h1>
        <p className="mt-4 text-sm text-muted">Stock and prices are checked again when you place your order.</p>
      </div>
      <CheckoutForm
        items={details.items}
        subtotal={details.subtotal}
        currency={settings.currency}
        codEnabled={settings.codEnabled}
        onlineEnabled={settings.onlinePaymentsEnabled}
        paymentNote={settings.paymentNote}
        shippingFlatRate={settings.shippingFlatRate}
        freeShippingThreshold={settings.freeShippingThreshold}
        user={user}
      />
    </div>
  );
}
