import Link from "next/link";
import { getPageSettings } from "@/lib/settings";
import { ContentLayout } from "@/components/store/ContentLayout";

export const metadata = { title: "Shipping & returns" };

export default async function ShippingReturnsPage() {
  const { shipping, returns } = await getPageSettings();
  return (
    <ContentLayout label="Shipping & returns" title="SHIPPING & RETURNS">
      <div className="grid gap-6 md:grid-cols-2">
        <section className="surface-card p-7">
          <h2 className="display text-2xl text-mustard">{shipping.title}</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted">
            {shipping.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>
        <section className="surface-card p-7">
          <h2 className="display text-2xl text-mustard">{returns.title}</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted">
            {returns.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>
      </div>
      <p className="mt-8 text-sm text-muted">Need a hand? <Link href="/contact" className="font-semibold text-mustard hover:underline">Contact us</Link>.</p>
    </ContentLayout>
  );
}
