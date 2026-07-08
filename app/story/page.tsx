import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Our Story" };

export default function StoryPage() {
  return (
    <article>
      <section className="relative h-[55vh] min-h-[400px] w-full overflow-hidden">
        <Image
          src="/images/lifestyle/tanjore-swatch.jpeg"
          alt="Hand-painted Tanjore motifs"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/35" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-page">
            <p className="eyebrow text-bg/80">Our story</p>
            <h1 className="mt-2 max-w-2xl text-4xl text-bg sm:text-5xl">
              Heritage you can actually wear.
            </h1>
          </div>
        </div>
      </section>

      <section className="container-page max-w-3xl py-16">
        <p className="text-lg leading-relaxed text-ink">
          The Desi Lab started with a simple frustration: the most beautiful
          parts of our culture — Tanjore paintings, kolams, temple art — live on
          walls and in museums, not in our wardrobes.
        </p>
        <p className="mt-6 leading-relaxed text-muted">
          So we built a lab. We work with hand-painting artists to bring those
          motifs onto clothing you’d reach for on a regular Tuesday — relaxed
          cotton shirts, painted one pocket at a time. The result is unisex,
          modern, and unmistakably rooted.
        </p>
        <p className="mt-6 leading-relaxed text-muted">
          Every piece is hand-painted, so every piece is slightly different. We
          think that’s exactly how heritage should travel — alive, imperfect,
          and yours.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-card">
            <Image
              src="/images/lifestyle/shirts-flatlay.jpeg"
              alt="Shirts styled on a bench"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-card">
            <Image
              src="/images/lifestyle/shirts-garden.jpeg"
              alt="Shirts hanging in a garden"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-12 grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
          <Value title="Hand-painted" body="Real artists, real brushwork. No prints pretending." />
          <Value title="Made in India" body="Crafted with local artisans, paid fairly." />
          <Value title="Made to last" body="Honest cotton and care, built for everyday." />
        </div>

        <div className="mt-12 text-center">
          <Link href="/shop" className="btn-primary">Shop the collection</Link>
        </div>
      </section>
    </article>
  );
}

function Value({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 className="text-lg">{title}</h3>
      <p className="mt-1 text-sm text-muted">{body}</p>
    </div>
  );
}
