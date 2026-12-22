import type { Metadata } from "next";
import { getStoreSettings } from "@/lib/settings";
import { CheckoutClient } from "./checkout-client";

export const metadata: Metadata = { title: "Commande" };
export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const settings = await getStoreSettings();
  return (
    <CheckoutClient
      shippingFlatRate={settings.shippingFlatRate}
      freeShippingThreshold={settings.freeShippingThreshold}
      codEnabled={settings.codEnabled}
      currency={settings.currency}
    />
  );
}
