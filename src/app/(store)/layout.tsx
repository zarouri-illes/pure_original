import { Header } from "@/components/store/Header";
import { Footer } from "@/components/store/Footer";
import { ToastProvider } from "@/components/providers/ToastProvider";
import { CartProvider } from "@/components/providers/CartProvider";
import { IntroOverlay } from "@/components/store/IntroOverlay";
import { ChalkProgress } from "@/components/brand/ChalkAnimations";
import { getCategories } from "@/lib/products";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const categories = await getCategories();
  return (
    <ToastProvider>
      <CartProvider>
        <IntroOverlay />
        <ChalkProgress />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[300] focus:bg-mustard focus:px-4 focus:py-2 focus:text-ink">Aller au contenu</a>
        <Header categories={categories.map((c) => ({ name: c.name, slug: c.slug }))} />
        <main id="main" className="min-h-[50vh]">{children}</main>
        <Footer />
      </CartProvider>
    </ToastProvider>
  );
}
