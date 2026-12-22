import Image from "next/image";
import Link from "next/link";
import { Instagram, Facebook, Send, MessageCircle } from "lucide-react";
import { getStoreSettings } from "@/lib/settings";
import { SwooshMark } from "@/components/brand/Marks";

export async function Footer() {
  const settings = await getStoreSettings();
  return (
    <footer className="mt-20 border-t border-line bg-charcoal">
      <div className="site-container py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image src="/images/logo.webp" alt="pure_original" width={92} height={92} className="h-24 w-24 object-contain" />
            <h3 className="display mt-4 text-2xl text-chalk">{settings.name}</h3>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{settings.footer.description}</p>
            <div className="mt-5 flex gap-2">
              {[{ href: settings.social.instagram, icon: Instagram, label: "Instagram" }, { href: settings.social.facebook, icon: Facebook, label: "Facebook" }, { href: settings.social.tiktok, icon: Send, label: "TikTok" }, { href: settings.social.whatsapp, icon: MessageCircle, label: "WhatsApp" }].map(({ href, icon: Icon, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-9 w-9 items-center justify-center border border-line text-muted transition-colors hover:border-mustard hover:text-mustard"><Icon size={16} /></a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="eyebrow text-xl">{settings.footer.shopTitle}</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li><Link href="/catalogue" className="hover:text-mustard">Tous les produits</Link></li>
              <li><Link href="/catalogue?sort=newest" className="hover:text-mustard">Nouveautés</Link></li>
              <li><Link href="/collection/curated-drops" className="hover:text-mustard">Sélections du moment</Link></li>
              <li><Link href="/wishlist" className="hover:text-mustard">Favoris</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="eyebrow text-xl">{settings.footer.helpTitle}</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li><Link href="/contact" className="hover:text-mustard">Nous contacter</Link></li>
              <li><Link href="/faq" className="hover:text-mustard">FAQ</Link></li>
              <li><Link href="/shipping-returns" className="hover:text-mustard">Livraison & retours</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="eyebrow text-xl">NOUS CONTACTER</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li><a href={`mailto:${settings.email}`} className="hover:text-mustard">{settings.email}</a></li>
              <li><a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="hover:text-mustard">{settings.phone}</a></li>
              <li>{settings.address}</li>
              <li>{settings.businessHours}</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {settings.name}. Vestes & doudounes d&apos;hiver. Tous droits réservés.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="hover:text-mustard">Politique de confidentialité</Link>
            <Link href="/terms" className="hover:text-mustard">Conditions d&apos;utilisation</Link>
            <Link href="/shipping-returns" className="hover:text-mustard">Livraison & retours</Link>
          </div>
        </div>
      </div>
      <SwooshMark className="mx-auto mb-6 h-5 w-48 opacity-70" />
    </footer>
  );
}
