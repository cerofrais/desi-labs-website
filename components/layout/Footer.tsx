import Link from "next/link";
import { site } from "@/config/site";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-paper">
      <div className="container-page grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="font-heading text-2xl tracking-wide">{site.name}</p>
          <p className="mt-3 max-w-xs text-sm text-muted">{site.description}</p>
        </div>

        <div>
          <p className="eyebrow mb-4">Shop</p>
          <ul className="space-y-2 text-sm text-ink">
            <li><Link href="/shop" className="link-underline">All products</Link></li>
            <li><Link href="/shop?collection=tanjore" className="link-underline">Tanjore Edit</Link></li>
            <li><Link href="/shop?collection=kolam" className="link-underline">Kolam</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">House</p>
          <ul className="space-y-2 text-sm text-ink">
            <li><Link href="/story" className="link-underline">Our story</Link></li>
            <li><a href={`mailto:${site.email}`} className="link-underline">Contact</a></li>
            <li><Link href="/shop" className="link-underline">Care & shipping</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Follow</p>
          <ul className="space-y-2 text-sm text-ink">
            <li><a href={site.social.instagram} className="link-underline">Instagram</a></li>
            <li><a href={site.social.pinterest} className="link-underline">Pinterest</a></li>
            <li><a href={site.social.youtube} className="link-underline">YouTube</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. Handcrafted in India.</p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
