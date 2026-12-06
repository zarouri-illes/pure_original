import Link from "next/link";
import { User, Package, Heart, LogOut } from "lucide-react";
import { logoutAction } from "@/app/actions/auth";

const links = [
  { href: "/account", label: "Profile", icon: User },
  { href: "/account/orders", label: "Orders", icon: Package },
  { href: "/wishlist", label: "Favourites", icon: Heart },
];

export function AccountNav({ active, name }: { active: string; name: string }) {
  return (
    <aside className="border border-line bg-charcoal p-5 lg:sticky lg:top-28 lg:w-64 lg:shrink-0">
      <p className="eyebrow text-xl">hello,</p>
      <p className="display mt-1 truncate text-2xl text-chalk">{name}</p>
      <nav className="mt-6 flex gap-2 overflow-x-auto lg:flex-col lg:gap-1" aria-label="Account navigation">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex shrink-0 items-center gap-2 border px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors ${
              active === label.toLowerCase() ? "border-mustard bg-mustard text-ink" : "border-line text-muted hover:border-mustard hover:text-mustard"
            }`}
          >
            <Icon size={15} /> {label}
          </Link>
        ))}
      </nav>
      <form action={logoutAction} className="mt-6 border-t border-line pt-5">
        <button className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted hover:text-danger"><LogOut size={15} /> LOG OUT</button>
      </form>
    </aside>
  );
}
