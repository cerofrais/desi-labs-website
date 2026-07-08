import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/data/products";
import { money } from "@/lib/format";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden rounded-card bg-paper">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt=""
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-pill bg-surface/90 px-3 py-1 text-[10px] uppercase tracking-[0.12em] text-ink">
            {product.badge}
          </span>
        )}
        {!product.inStock && (
          <span className="absolute right-3 top-3 rounded-pill bg-ink/80 px-3 py-1 text-[10px] uppercase tracking-[0.12em] text-bg">
            Sold out
          </span>
        )}
      </div>
      <div className="mt-3">
        <h3 className="text-sm font-medium text-ink group-hover:text-accent">
          {product.name}
        </h3>
        <p className="text-xs text-muted">{product.subtitle}</p>
        <p className="mt-1 text-sm">
          {money(product.price)}
          {product.compareAt && (
            <span className="ml-2 text-xs text-muted line-through">
              {money(product.compareAt)}
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
