import { AdminPageHeader } from "@/components/admin/AdminUI";
import { JsonSettingEditor } from "@/components/admin/JsonSettingEditor";
import { getSettingValue, defaultHome, defaultPages, defaultStore } from "@/lib/settings";

export const dynamic = "force-dynamic";
export const metadata = { title: "Content" };

export default async function AdminContentPage() {
  const [home, pages, store] = await Promise.all([
    getSettingValue("home", defaultHome),
    getSettingValue("pages", defaultPages),
    getSettingValue("store", defaultStore),
  ]);

  return (
    <>
      <AdminPageHeader eyebrow="storefront content" title="CONTENT" description="Edit the words shown across the store. The official logo is never changed here." />
      <div className="space-y-5">
        <JsonSettingEditor
          title="HOMEPAGE"
          description="Hero heading and copy, call-to-action labels, promotional banner, section titles and social text."
          settingKey="home"
          group="content"
          value={home}
        />
        <JsonSettingEditor
          title="INFORMATION PAGES"
          description="About story, FAQ questions and answers, shipping, returns, privacy and terms copy."
          settingKey="pages"
          group="content"
          value={pages}
        />
        <JsonSettingEditor
          title="FOOTER & CONTACT DETAILS"
          description="Store name, email, phone, address, business hours, social links and footer descriptions."
          settingKey="store"
          group="general"
          value={store}
        />
      </div>
    </>
  );
}
