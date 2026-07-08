"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { money } from "@/lib/format";

const FREE_SHIPPING_THRESHOLD = 2999;
const SHIPPING_FLAT = 149;

export default function CartPage() {
  const { items, subtotal, setQty, remove, clear, count } = useCart();
  const [placed, setPlaced] = useState(false);

  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
  const total = subtotal + shipping;

  if (placed) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
        <p className="eyebrow">Order confirmed</p>
        <h1 className="mt-2 text-4xl">Thank you 🙏</h1>
        <p className="mt-3 max-w-md text-muted">
          This is a demo checkout — no payment was taken. Your order has been
          recorded locally. Hook up a payment provider to go live.
        </p>
        <Link href="/shop" className="btn-primary mt-8">Keep shopping</Link>
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
        <h1 className="text-4xl">Your bag is empty</h1>
        <p className="mt-3 text-muted">Let’s fix that.</p>
        <Link href="/shop" className="btn-primary mt-8">Shop the collection</Link>
      </div>
    );
  }

  return (
    <div className="container-page py-12">
      <h1 className="mb-8 text-4xl">Your bag</h1>

      <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
        {/* Items */}
        <div>
          {items.map((item) => (
            <div
              key={`${item.slug}-${item.size}`}
              className="flex gap-5 border-b border-line py-6"
            >
              <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-sm bg-paper">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-3">
                  <Link
                    href={`/product/${item.slug}`}
                    className="font-medium hover:text-accent"
                  >
                    {item.name}
                  </Link>
                  <p>{money(item.price * item.qty)}</p>
                </div>
                <p className="mt-1 text-sm text-muted">Size {item.size}</p>
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center rounded-pill border border-line">
                    <button
                      onClick={() => setQty(item.slug, item.size, item.qty - 1)}
                      className="px-3 py-1 text-muted hover:text-ink"
                    >
                      −
                    </button>
                    <span className="w-7 text-center text-sm">{item.qty}</span>
                    <button
                      onClick={() => setQty(item.slug, item.size, item.qty + 1)}
                      className="px-3 py-1 text-muted hover:text-ink"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => remove(item.slug, item.size)}
                    className="text-sm text-muted hover:text-accent"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={clear}
            className="mt-6 text-sm text-muted hover:text-accent"
          >
            Clear bag
          </button>
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-card border border-line bg-surface p-6 lg:sticky lg:top-28">
          <h2 className="font-heading text-xl">Order summary</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd>{money(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Shipping</dt>
              <dd>{shipping === 0 ? "Free" : money(shipping)}</dd>
            </div>
            {shipping > 0 && (
              <p className="text-xs text-muted">
                Add {money(FREE_SHIPPING_THRESHOLD - subtotal)} more for free
                shipping.
              </p>
            )}
            <div className="flex justify-between border-t border-line pt-3 text-base">
              <dt>Total</dt>
              <dd className="font-heading text-lg">{money(total)}</dd>
            </div>
          </dl>
          <button
            onClick={() => {
              setPlaced(true);
              clear();
            }}
            className="btn-primary mt-6 w-full"
          >
            Checkout
          </button>
          <p className="mt-3 text-center text-xs text-muted">
            Demo checkout — no real payment is taken.
          </p>
        </aside>
      </div>
    </div>
  );
}
