import { getPageSettings } from "@/lib/settings";
import { ContentLayout } from "@/components/store/ContentLayout";
import { FaqList } from "@/components/store/FaqList";

export const metadata = { title: "FAQ" };

export default async function FaqPage() {
  const { faq } = await getPageSettings();
  return (
    <ContentLayout label="FAQ" title="GOOD QUESTIONS" intro="Everything you might want to know before picking up a piece.">
      <FaqList items={faq} />
      <p className="mt-8 text-sm text-muted">Still stuck? <a href="/contact" className="font-semibold text-mustard hover:underline">Get in touch</a> — we reply as fast as we can.</p>
    </ContentLayout>
  );
}
