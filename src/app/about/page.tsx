import Image from "next/image";
import { getPageSettings } from "@/lib/settings";
import { ContentLayout } from "@/components/store/ContentLayout";
import { SwooshMark, CrownMark, SplatterMark, StarBurstMark } from "@/components/brand/Marks";
import { SprayDots, DrawCircle, GraffitiCluster } from "@/components/brand/ChalkAnimations";

export const metadata = { title: "Our story" };

export default async function AboutPage() {
  const { about } = await getPageSettings();
  return (
    <ContentLayout label="Our story" title={about.title} intro={about.intro}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-5 text-sm leading-relaxed text-muted">
          {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p className="hand pt-2 text-3xl text-mustard">the best pieces already exist.</p>
        </div>
        <div className="relative aspect-[4/3] border border-line bg-charcoal">
          <Image src="/images/products/rack-neutral.jpg" alt="Hand-picked rail of vintage clothing" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          <CrownMark className="absolute -left-6 -top-8 h-20 w-28 -rotate-12" />
          <StarBurstMark className="pointer-events-none absolute -right-5 -bottom-5 h-14 w-14 rotate-12 text-mustard" />
          <SplatterMark className="pointer-events-none absolute -right-8 top-4 h-24 w-24 opacity-40" />
          <div className="tape absolute -bottom-4 left-10 h-9 w-24 rotate-3" />
        </div>
      </div>

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {about.values.map((value, index) => (
          <div key={value.title} className="surface-card relative p-6">
            <span className="hand absolute right-4 top-3 text-3xl text-mustard/60">0{index + 1}</span>
            <h2 className="display text-lg text-chalk">{value.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{value.text}</p>
          </div>
        ))}
      </div>

      <div className="relative mt-14 flex flex-col items-center gap-4 overflow-hidden border-y border-line py-10 text-center">
        <GraffitiCluster variant="spray" className="left-4 top-2 h-24 w-28 opacity-60" />
        <SprayDots className="absolute right-10 bottom-2 h-20 w-20 opacity-50" count={5} />
        <SwooshMark className="h-5 w-56" />
        <p className="hand text-3xl text-chalk">Wear it. Keep it. Pass it on.</p>
        <DrawCircle className="absolute h-24 w-72 opacity-20" delay={0.2} />
      </div>
    </ContentLayout>
  );
}
