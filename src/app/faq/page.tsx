import { getPageSettings } from "@/lib/settings";
import { ContentLayout } from "@/components/store/ContentLayout";
export const metadata = { title: "FAQ" };
export default async function FaqPage() {
  const { faq } = await getPageSettings();
  return (<ContentLayout label="M3AWNA" title={faq.title} intro={faq.intro}><div className="space-y-4">{faq.items.map((item)=> (<details key={item.question} className="surface-card p-5"><summary className="cursor-pointer font-display text-lg text-chalk">{item.question}</summary><p className="mt-3 text-sm leading-relaxed text-muted">{item.answer}</p></details>))}</div></ContentLayout>);
}
