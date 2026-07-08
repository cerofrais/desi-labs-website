import Link from "next/link";
import Image from "next/image";
import { site } from "@/config/site";
import { products, collections } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const featured = products.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="relative h-[78vh] min-h-[520px] w-full overflow-hidden">
          <Image
            src="/images/lifestyle/shirts-garden.jpeg"
            alt="Hand-painted shirts hanging in a garden"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/10 to-transparent" />
          <div className="absolute inset-0 flex items-end">
            <div className="container-page pb-14">
              <p className="eyebrow text-bg/80">The Desi Lab</p>
              <h1 className="mt-3 max-w-2xl text-4xl leading-tight text-bg sm:text-5xl md:text-6xl">
                Wear the culture. <br /> Stay modern.
              </h1>
              <p className="mt-4 max-w-md text-bg/90">
                Heritage Indian crafts — hand-painted Tanjore art, kolam,
                temple motifs — reimagined for everyday modern wear.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/shop" className="btn-primary">Shop the collection</Link>
                <Link
                  href="/story"
                  className="btn border border-bg/70 text-bg hover:bg-bg hover:text-ink"
                >
                  Our story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collections strip */}
      <section className="container-page py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {collections.map((c) => (
            <Link
              key={c.slug}
              href={`/shop?collection=${c.slug}`}
              className="group rounded-card border border-line bg-surface p-7 transition-colors hover:border-accent"
            >
              <p className="eyebrow">Collection</p>
              <h3 className="mt-2 text-2xl group-hover:text-accent">{c.name}</h3>
              <p className="mt-2 text-sm text-muted">{c.blurb}</p>
              <span className="mt-4 inline-block text-[13px] uppercase tracking-[0.12em] text-accent">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="container-page pb-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="eyebrow">New in</p>
            <h2 className="mt-1 text-3xl">The latest drop</h2>
          </div>
          <Link href="/shop" className="hidden text-[13px] uppercase tracking-[0.12em] text-ink link-underline sm:inline">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Craft story band */}
      <section className="mt-16 bg-paper">
        <div className="container-page grid items-center gap-10 py-16 md:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-card">
            <Image
              src="/images/lifestyle/tanjore-swatch.jpeg"
              alt="Hand-painted Tanjore motifs on cloth"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="eyebrow">The craft</p>
            <h2 className="mt-2 text-3xl leading-snug">
              Painted by hand, one motif at a time.
            </h2>
            <p className="mt-4 text-muted">
              Every piece begins as a blank pocket and the steady hand of a
              Tanjore artist. Gods, peacocks, lotuses, kolams — drawn from
              temple walls and grandmothers’ doorsteps, laid in gold leaf and
              colour, then stitched onto shirts you’ll actually live in.
            </p>
            <p className="mt-4 text-muted">
              No two are identical. That’s the point.
            </p>
            <Link href="/story" className="btn-outline mt-7">Read the story</Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-page py-20 text-center">
        <p className="eyebrow">Join the lab</p>
        <h2 className="mx-auto mt-2 max-w-xl text-3xl">
          First dibs on new drops & artist editions.
        </h2>
        <form className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            placeholder="you@email.com"
            className="flex-1 rounded-pill border border-line bg-surface px-5 py-3 text-sm outline-none focus:border-accent"
          />
          <button type="submit" className="btn-primary">Subscribe</button>
        </form>
        <p className="mt-3 text-xs text-muted">
          We’ll only write when there’s something good. {site.email}
        </p>
      </section>
    </>
  );
}
