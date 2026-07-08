# The Desi Lab

Curated wearables for a generation that carries its roots with it — heritage
Indian crafts (hand-painted Tanjore art, kolam, temple motifs) reimagined for
everyday modern wear.

Built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS**.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Project structure

```
config/
  theme.ts      ← all colors, fonts, radii (the design system)
  site.ts       ← brand name, nav, social, announcement bar, copy
data/
  products.ts   ← the product catalog + collections
lib/
  theme.ts      ← turns theme tokens into CSS variables
  format.ts     ← currency formatting
app/            ← routes (home, /shop, /product/[slug], /cart, /story)
components/     ← Header, Footer, cart, ProductCard, etc.
public/
  brand/        ← logo
  images/       ← lifestyle + product photos
```

## Configuring the look (themes)

Everything visual is driven from **`config/theme.ts`**. Two ways to re-skin:

1. **Switch theme** — change one line:
   ```ts
   export const ACTIVE_THEME = "earthy"; // "earthy" | "vibrant" | "minimal"
   ```
2. **Tweak a theme** — edit the color/font/radius values inside any theme.

These tokens become CSS variables on `:root` and are wired into Tailwind, so
you can use classes like `bg-cream`-style utilities: `bg-bg`, `bg-surface`,
`bg-paper`, `text-ink`, `text-muted`, `bg-accent`, `text-on-accent`,
`rounded-card`, `rounded-pill`, `max-w-container`, `font-heading`, `font-body`.

Add a brand-new palette by adding another entry to the `themes` object.

## Configuring content

- **Brand / nav / contact / announcement bar:** `config/site.ts`
- **Products & collections:** `data/products.ts`

## Images

Real photos live in `public/images/`. To add dedicated product shots, drop
them in `public/images/products/` and point a product's `images: []` array at
them in `data/products.ts`.

## What's mocked

- **Checkout** is a demo — it confirms an order and clears the bag without
  taking payment. To go live, wire the `Checkout` button in `app/cart/page.tsx`
  to a payment provider (Stripe, Razorpay, etc.).
- The newsletter form is front-end only.
