import type { Metadata } from "next";
import "./globals.css";
import { getStoreSettings } from "@/lib/settings";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "pure_original — Frip & Vintage", template: "%s | pure_original" },
  description: "Vêtements frip et vintage sélectionnés à la main. Des pièces uniques, choisies avec soin et faites pour être portées à nouveau.",
  openGraph: { type: "website", siteName: "pure_original", title: "pure_original — Frip & Vintage", description: "Trouve ton prochain original. Vêtements frip et vintage sélectionnés à la main.", images: ["/images/logo.webp"] },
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
