import { getPageSettings } from "@/lib/settings";
import { ContentLayout } from "@/components/store/ContentLayout";

export const metadata = { title: "Privacy policy" };

export default async function PrivacyPage() {
  const { privacy } = await getPageSettings();
  return (
    <ContentLayout label="Privacy" title={privacy.title}>
      <div className="max-w-3xl space-y-5 text-sm leading-relaxed text-muted">
        {privacy.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </ContentLayout>
  );
}
