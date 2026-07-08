import Link from "next/link";
import { products, collections } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export const metadata = { title: "Shop" };

export default function ShopPage({
  searchParams,
}: {
  searchParams: { collection?: string };
}) {
  const active = searchParams.collection;
  const filtered = active
    ? products.filter((p) => p.collection === active)
    : products;

  const activeName =
    collections.find((c) => c.slug === active)?.name ?? "All products";

  return (
    <div className="container-page py-12">
      <header className="mb-8 border-b border-line pb-6">
        <p className="eyebrow">Shop</p>
        <h1 className="mt-1 text-4xl">{activeName}</h1>
      </header>

      {/* Filters */}
      <div className="mb-10 flex flex-wrap gap-2">
        <FilterPill href="/shop" label="All" activeWhen={!active} />
        {collections.map((c) => (
          <FilterPill
            key={c.slug}
            href={`/shop?collection=${c.slug}`}
            label={c.name}
            activeWhen={active === c.slug}
          />
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted">Nothing here yet — check back soon.</p>
      ) : (
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterPill({
  href,
  label,
  activeWhen,
}: {
  href: string;
  label: string;
  activeWhen: boolean;
}) {
  return (
    <Link
      href={href}
      className={`rounded-pill border px-4 py-2 text-[12px] uppercase tracking-[0.1em] transition-colors ${
        activeWhen
          ? "border-accent bg-accent text-on-accent"
          : "border-line text-ink hover:border-accent"
      }`}
    >
      {label}
    </Link>
  );
}
