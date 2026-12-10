import type { Metadata } from "next";
import { AdminLayout } from "@/components/admin/AdminLayout";

export const metadata: Metadata = {
  title: "Admin — pure_original",
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-DZ">
      <body className="min-h-screen bg-ink text-chalk antialiased">
        <AdminLayout>{children}</AdminLayout>
      </body>
    </html>
  );
}
