"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import { useCart } from "@/components/cart/CartContext";
import { money } from "@/lib/format";

export default function ProductPurchase({ product }: { product: Product }) {
  const { add } = useCart();
  const [size, setSize] = useState<string>("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");

  function handleAdd() {
    if (!size) {
      setError("Please choose a size");
      return;
    }
    setError("");
    add({
      slug: product.slug,
      name: product.name,
      price: product.price,
      size,
      image: product.images[0],
      qty,
    });
  }

  return (
    <div>
      <p className="mt-4 text-xl">
        {money(product.price)}
        {product.compareAt && (
          <span className="ml-3 text-base text-muted line-through">
            {money(product.compareAt)}
          </span>
        )}
      </p>

      <p className="mt-5 text-muted">{product.description}</p>

      {/* Sizes */}
      <div className="mt-7">
        <div className="mb-2 flex items-center justify-between">
          <span className="eyebrow">Size</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              onClick={() => {
                setSize(s);
                setError("");
              }}
              className={`min-w-12 rounded-sm border px-4 py-2 text-sm transition-colors ${
                size === s
                  ? "border-accent bg-accent text-on-accent"
                  : "border-line text-ink hover:border-accent"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        {error && <p className="mt-2 text-sm text-accent">{error}</p>}
      </div>

      {/* Quantity + add */}
      <div className="mt-7 flex items-center gap-3">
        <div className="flex items-center rounded-pill border border-line">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-4 py-2 text-muted hover:text-ink"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-8 text-center text-sm">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="px-4 py-2 text-muted hover:text-ink"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <button
          onClick={handleAdd}
          disabled={!product.inStock}
          className="btn-primary flex-1"
        >
          {product.inStock ? "Add to bag" : "Sold out"}
        </button>
      </div>

      {/* Details */}
      <ul className="mt-8 space-y-1.5 border-t border-line pt-6 text-sm text-muted">
        {product.details.map((d) => (
          <li key={d} className="flex gap-2">
            <span className="text-accent">•</span>
            {d}
          </li>
        ))}
      </ul>
    </div>
  );
}
