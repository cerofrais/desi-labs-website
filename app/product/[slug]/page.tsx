import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/data/products";
import ProductPurchase from "@/components/product/ProductPurchase";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  return { title: product?.name ?? "Product" };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.slug !== product.slug && p.collection === product.collection)
    .slice(0, 4);

  return (
    <div className="container-page py-10">
      <nav className="mb-6 text-xs text-muted">
        <Link href="/shop" className="link-underline">Shop</Link>
        <span className="mx-2">/</span>
        <span>{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div className="grid gap-4">
          {product.images.map((src, i) => (
            <div
              key={src + i}
              className="relative aspect-[4/5] overflow-hidden rounded-card bg-paper"
            >
              <Image
                src={src}
                alt={`${product.name} ${i + 1}`}
                fill
                priority={i === 0}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Info */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{product.art} · Hand-painted</p>
          <h1 className="mt-2 text-4xl leading-tight">{product.name}</h1>
          <p className="mt-1 text-muted">{product.subtitle}</p>
          <ProductPurchase product={product} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="mb-8 text-2xl">You may also like</h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
