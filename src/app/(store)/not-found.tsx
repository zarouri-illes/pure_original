import Link from "next/link";
import { CrownMark, EmptyBagMark } from "@/components/brand/Marks";

export default function NotFound() {
  return (
    <div className="site-container flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <CrownMark className="h-20 w-28" />
      <EmptyBagMark className="mt-6 h-32 w-32 opacity-50" />
      <h1 className="display mt-4 text-6xl sm:text-8xl">404</h1>
      <p className="hand mt-2 text-3xl text-mustard">This piece isn&apos;t on the rack.</p>
      <p className="mt-3 max-w-md text-sm text-muted">It may have sold out, moved, or never existed. There&apos;s plenty more to find.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn-primary">GO HOME</Link>
        <Link href="/shop" className="btn-outline">SHOP ALL</Link>
      </div>
    </div>
  );
}
