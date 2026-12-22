import { getPageSettings } from "@/lib/settings";
import { ContentLayout } from "@/components/store/ContentLayout";
export const metadata = { title: "Confidentialité" };
export default async function PrivacyPage() {
  const { privacy } = await getPageSettings();
  return (
    <ContentLayout label="Légal" title={privacy.title} intro={privacy.intro}>
      <div className="space-y-8">
        {privacy.sections.map((s) => (
          <section key={s.heading} className="border-b border-line pb-6 last:border-0">
            <h2 className="display text-xl text-chalk">{s.heading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
          </section>
        ))}
      </div>
    </ContentLayout>
  );
}
