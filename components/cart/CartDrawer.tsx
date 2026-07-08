"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "./CartContext";
import { money } from "@/lib/format";

export default function CartDrawer() {
  const { isOpen, close, items, subtotal, setQty, remove, count } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        onClick={close}
        className={`fixed inset-0 z-50 bg-ink/30 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isOpen}
      />

      {/* Panel */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-surface shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Shopping bag"
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="font-heading text-xl">Your bag ({count})</h2>
          <button onClick={close} aria-label="Close" className="text-2xl leading-none text-muted hover:text-ink">
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-muted">Your bag is empty.</p>
            <Link href="/shop" onClick={close} className="btn-primary">
              Start shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.map((item) => (
                <div
                  key={`${item.slug}-${item.size}`}
                  className="flex gap-4 border-b border-line py-4"
                >
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-sm bg-paper">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={close}
                        className="text-sm font-medium text-ink hover:text-accent"
                      >
                        {item.name}
                      </Link>
                      <button
                        onClick={() => remove(item.slug, item.size)}
                        className="text-xs text-muted hover:text-accent"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-muted">Size {item.size}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center rounded-pill border border-line">
                        <button
                          onClick={() => setQty(item.slug, item.size, item.qty - 1)}
                          className="px-3 py-1 text-muted hover:text-ink"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm">{item.qty}</span>
                        <button
                          onClick={() => setQty(item.slug, item.size, item.qty + 1)}
                          className="px-3 py-1 text-muted hover:text-ink"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-sm">{money(item.price * item.qty)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-line px-6 py-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-muted">Subtotal</span>
                <span className="font-heading text-lg">{money(subtotal)}</span>
              </div>
              <p className="mb-4 text-xs text-muted">
                Shipping & taxes calculated at checkout.
              </p>
              <Link href="/cart" onClick={close} className="btn-primary w-full">
                Checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
