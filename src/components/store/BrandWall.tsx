import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { BRANDS } from "@/lib/constants";

const BRAND_LOGOS: Record<string, string> = {
  "The North Face": "/images/brands/the-north-face.svg",
  Columbia: "/images/brands/columbia.svg",
  Nike: "/images/brands/nike.svg",
  Napapijri: "/images/brands/napapijri.svg",
  "Jack Wolfskin": "/images/brands/jack-wolfskin.png",
  Carhartt: "/images/brands/carhartt.svg",
  Kappa: "/images/brands/kappa.svg",
  Adidas: "/images/brands/adidas.svg",
  "Lyle & Scott": "/images/brands/lyle-scott.png",
  Timberland: "/images/brands/timberland.svg",
  Vans: "/images/brands/vans.svg",
  Puma: "/images/brands/puma.svg",
};

export function BrandWall({ className }: { className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-4", className)}>
      {BRANDS.map((brand) => (
        <Link
          key={brand}
          href={`/catalogue?brand=${encodeURIComponent(brand)}`}
          aria-label={`Voir les pièces ${brand}`}
          className="group relative flex min-h-[112px] items-center justify-center border-b border-r border-line bg-paper px-5 py-6 transition-all duration-300 hover:border-mustard hover:bg-chalk sm:min-h-[150px] sm:px-8"
        >
          <div className="relative h-12 w-full max-w-[160px] transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:max-w-[190px]">
            <Image
              src={BRAND_LOGOS[brand]}
              alt={`Logo ${brand}`}
              fill
              unoptimized
              sizes="(max-width: 640px) 45vw, (max-width: 1024px) 28vw, 190px"
              className="object-contain"
            />
          </div>
          <span className="pointer-events-none absolute inset-x-4 bottom-2 h-px scale-x-0 bg-mustard transition-transform duration-300 group-hover:scale-x-100" />
        </Link>
      ))}
    </div>
  );
}
