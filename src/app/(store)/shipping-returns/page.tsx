import { getPageSettings } from "@/lib/settings";
import { ContentLayout } from "@/components/store/ContentLayout";
export const metadata = { title: "Shipping & Returns" };
export default async function ShippingReturnsPage() {
  const { shipping } = await getPageSettings();
  return (
    <ContentLayout label="M3AWNA" title={shipping.title} intro={shipping.intro}>
      <div className="space-y-8">
        {shipping.sections.map((s) => (
          <section key={s.heading} className="border-b border-line pb-6 last:border-0">
            <h2 className="display text-xl text-chalk">{s.heading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
          </section>
        ))}
      </div>
    </ContentLayout>
  );
}
