import type { Metadata } from "next";
import "./globals.css";
import { getStoreSettings } from "@/lib/settings";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "pure_original — Vestes & Doudounes d'Hiver", template: "%s | pure_original" },
  description: "Vestes et doudounes d'hiver sélectionnées à la main : The North Face, Columbia, Napapijri, Carhartt, Nike et plus.",
  openGraph: { type: "website", siteName: "pure_original", title: "pure_original — Vestes & Doudounes d'Hiver", description: "Trouve ta prochaine veste d'hiver. Vestes et doudounes outdoor et streetwear sélectionnées à la main.", images: ["/images/logo.webp"] },
  icons: { icon: "/images/logo.webp", apple: "/images/logo.webp" },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getStoreSettings();
  return (
    <html lang={settings.locale}>
      <body className="min-h-screen bg-ink text-chalk overflow-x-hidden">{children}</body>
    </html>
  );
}
