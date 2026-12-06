import { AdminPageHeader, Panel } from "@/components/admin/AdminUI";
import { JsonSettingEditor } from "@/components/admin/JsonSettingEditor";
import { getSettingValue, defaultStore } from "@/lib/settings";

export const dynamic = "force-dynamic";
export const metadata = { title: "Store settings" };

export default async function AdminSettingsPage() {
  const store = await getSettingValue("store", defaultStore);
  return (
    <>
      <AdminPageHeader eyebrow="configuration" title="STORE SETTINGS" description="Country-specific rules, payment options and shipping are configurable here — nothing is hardcoded." />
      <div className="grid gap-5 xl:grid-cols-[1fr_300px]">
        <JsonSettingEditor
          title="GENERAL SETTINGS"
          description="Store name, currency, locale, contact details, guest checkout, cash on delivery, online payment flag, shipping flat rate, free-shipping threshold, order number prefix, low-stock threshold and social links."
          settingKey="store"
          group="general"
          value={store}
        />
        <div className="space-y-4">
          <Panel title="PAYMENT SAFETY" subtitle="Important">
            <p className="text-xs leading-relaxed text-muted">
              Online payment is shown to customers only when <code className="text-mustard">onlinePaymentsEnabled</code> is true. Enable it only after a real provider has been configured and tested.
            </p>
          </Panel>
          <Panel title="CHECKOUT" subtitle="Currently configured">
            <ul className="space-y-2 text-xs text-muted">
              <li>Guest checkout: <span className="text-chalk">{store.guestCheckout ? "Enabled" : "Disabled"}</span></li>
              <li>Cash on delivery: <span className="text-chalk">{store.codEnabled ? "Enabled" : "Disabled"}</span></li>
              <li>Currency: <span className="text-chalk">{store.currency}</span></li>
              <li>Shipping flat rate: <span className="text-chalk">{(store.shippingFlatRate / 100).toFixed(2)}</span></li>
              <li>Free shipping over: <span className="text-chalk">{(store.freeShippingThreshold / 100).toFixed(2)}</span></li>
            </ul>
          </Panel>
          <Panel title="DEMO DATA" subtitle="Production note">
            <p className="text-xs leading-relaxed text-muted">Seeded products and orders are for demonstration. Replace them through Product and Order management before going live.</p>
          </Panel>
        </div>
      </div>
    </>
  );
}
