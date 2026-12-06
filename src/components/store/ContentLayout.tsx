import { Breadcrumbs } from "@/components/store/SectionHeading";
import { SwooshMark, StarBurstMark } from "@/components/brand/Marks";
import { SprayDots, DrawScribble } from "@/components/brand/ChalkAnimations";

export function ContentLayout({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="site-container pb-12">
      <Breadcrumbs items={[{ label }]} />
      <div className="relative mb-10 max-w-4xl">
        <StarBurstMark className="pointer-events-none absolute -right-4 top-0 h-16 w-16 rotate-12 opacity-60 sm:right-10" />
        <SprayDots className="absolute -left-8 top-16 hidden h-24 w-24 opacity-50 sm:block" count={6} />
        <p className="eyebrow">{label}</p>
        <h1 className="display mt-2 text-5xl underline-mark inline-block sm:text-7xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">{intro}</p>}
        <SwooshMark className="mt-5 h-4 w-48 opacity-70" />
        <DrawScribble className="absolute bottom-0 right-0 hidden h-10 w-40 opacity-25 lg:block" delay={0.3} />
      </div>
      {children}
    </div>
  );
}
