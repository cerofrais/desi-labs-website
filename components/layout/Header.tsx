"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { site } from "@/config/site";
import { useCart } from "@/components/cart/CartContext";

export default function Header() {
  const { count, open } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/85 backdrop-blur">
      {site.announcement && (
        <div className="bg-accent text-on-accent">
          <p className="container-page py-2 text-center text-[11px] uppercase tracking-[0.14em]">
            {site.announcement}
          </p>
        </div>
      )}

      <div className="container-page flex h-16 items-center justify-between gap-4">
        {/* Left: nav (desktop) / hamburger (mobile) */}
        <nav className="hidden flex-1 items-center gap-7 md:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-underline text-[13px] uppercase tracking-[0.12em] text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          aria-label="Open menu"
          onClick={() => setMenuOpen((v) => !v)}
          className="flex-1 text-left text-ink md:hidden"
        >
          <span className="text-xl">≡</span>
        </button>

        {/* Center: logo */}
        <Link href="/" className="shrink-0">
          <Image
            src={site.logo}
            alt={site.name}
            width={120}
            height={64}
            priority
            className="h-11 w-auto mix-blend-multiply"
          />
        </Link>

        {/* Right: cart */}
        <div className="flex flex-1 items-center justify-end gap-5">
          <Link
            href="/shop"
            className="hidden text-[13px] uppercase tracking-[0.12em] text-ink link-underline sm:inline"
          >
            Search
          </Link>
          <button
            onClick={open}
            className="relative text-[13px] uppercase tracking-[0.12em] text-ink hover:text-accent"
            aria-label="Open cart"
          >
            Bag
            {count > 0 && (
              <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-pill bg-accent px-1.5 text-[11px] text-on-accent">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="border-t border-line bg-surface md:hidden">
          <div className="container-page flex flex-col py-3">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-2 text-[13px] uppercase tracking-[0.12em] text-ink"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
