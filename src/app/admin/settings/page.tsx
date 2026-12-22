import { getStoreSettings } from "@/lib/settings";
import { SettingsForm } from "./settings-form";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const store = await getStoreSettings();
  return <SettingsForm initial={store} />;
}
