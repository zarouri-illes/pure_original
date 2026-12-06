import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/store/Header";
import { Footer } from "@/components/store/Footer";
import { ToastProvider } from "@/components/providers/ToastProvider";
import { IntroOverlay } from "@/components/store/IntroOverlay";
import { ChalkProgress } from "@/components/brand/ChalkAnimations";
import { getSession } from "@/lib/auth";
import { getCart, getCartItemCount } from "@/lib/cart";
import { getCategories } from "@/lib/products";
import { getStoreSettings } from "@/lib/settings";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "pure_original — Thrift & Vintage",
    template: "%s | pure_original",
  },
  description:
    "Curated thrift and vintage clothing. One-of-one pieces, hand-picked and made to be worn again.",
  openGraph: {
    type: "website",
    siteName: "pure_original",
    title: "pure_original — Thrift & Vintage",
    description: "Find your next original. Curated thrift and vintage clothing.",
    images: ["/images/logo.webp"],
  },
  icons: { icon: "/images/logo.webp", apple: "/images/logo.webp" },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [session, categories, settings] = await Promise.all([
    getSession(),
    getCategories(),
    getStoreSettings(),
  ]);
  const cart = await getCart(session?.userId ?? null);
  const count = cart ? await getCartItemCount(cart.id) : 0;

  return (
    <html lang={settings.locale}>
      <body className="min-h-screen bg-ink text-chalk">
        <ToastProvider>
          <IntroOverlay />
          <ChalkProgress />
          <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[300] focus:bg-mustard focus:px-4 focus:py-2 focus:text-ink">
            Skip to content
          </a>
          <Header initialCount={count} categories={categories.map((c) => ({ name: c.name, slug: c.slug }))} />
          <main id="main" className="min-h-[50vh]">
            {children}
          </main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
