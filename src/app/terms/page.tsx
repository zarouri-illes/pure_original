import { getPageSettings } from "@/lib/settings";
import { ContentLayout } from "@/components/store/ContentLayout";

export const metadata = { title: "Terms & conditions" };

export default async function TermsPage() {
  const { terms } = await getPageSettings();
  return (
    <ContentLayout label="Terms" title={terms.title}>
      <div className="max-w-3xl space-y-5 text-sm leading-relaxed text-muted">
        {terms.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </ContentLayout>
  );
}
