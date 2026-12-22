import Link from "next/link";
import { getStoreSettings } from "@/lib/settings";
import { ContentLayout } from "@/components/store/ContentLayout";
import { ContactForm } from "@/components/store/ContactForm";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";

export const metadata = { title: "Contact" };

export default async function ContactPage() {
  const settings = await getStoreSettings();
  const details = [
    { icon: Mail, label: "E-mail", value: settings.email, href: `mailto:${settings.email}` },
    { icon: Phone, label: "Téléphone", value: settings.phone, href: `tel:${settings.phone.replace(/\s/g, "")}` },
    { icon: MapPin, label: "Nous trouver", value: settings.address },
    { icon: Clock, label: "Horaires", value: settings.businessHours },
  ];
  return (
    <ContentLayout label="Contact" title="DISCUTONS" intro="Une question sur une taille, une pièce ou une commande ? Nous sommes toujours ravis de t'aider.">
      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <ContactForm />
        <aside className="space-y-4">
          <div className="surface-card p-6">
            <h2 className="display text-xl">COORDONNÉES</h2>
            <div className="mt-5 space-y-5">
              {details.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex gap-3">
                  <Icon size={18} className="mt-0.5 shrink-0 text-mustard" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-muted">{label}</p>
                    {href ? <a href={href} className="text-sm text-chalk hover:text-mustard">{value}</a> : <p className="text-sm text-chalk">{value}</p>}
                  </div>
                </div>
              ))}
            </div>
            <a href={settings.social.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-outline mt-6 w-full"><MessageCircle size={16} /> ÉCRIS-NOUS</a>
          </div>
          <div className="surface-card p-6">
            <h2 className="display text-xl">LIENS RAPIDES</h2>
            <div className="mt-4 flex flex-col gap-2 text-sm text-muted">
              <Link href="/faq" className="hover:text-mustard">Questions fréquentes</Link>
              <Link href="/shipping-returns" className="hover:text-mustard">Livraison & retours</Link>
              <Link href="/catalogue" className="hover:text-mustard">Voir le catalogue</Link>
            </div>
          </div>
        </aside>
      </div>
    </ContentLayout>
  );
}
