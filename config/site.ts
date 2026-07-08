/**
 * Brand + content configuration. Edit copy, nav, and contact
 * details here without touching components.
 */
export const site = {
  name: "The Desi Lab",
  tagline: "Wear the culture. Stay modern.",
  description:
    "Curated wearables for a generation that carries its roots with it — heritage Indian crafts, reimagined for everyday modern life.",
  logo: "/brand/logo.png",
  email: "hello@thedesilab.com",
  currency: "₹",
  social: {
    instagram: "https://instagram.com/thedesilab",
    pinterest: "https://pinterest.com/thedesilab",
    youtube: "https://youtube.com/@thedesilab",
  },
  nav: [
    { label: "Shop", href: "/shop" },
    { label: "Tanjore Edit", href: "/shop?collection=tanjore" },
    { label: "Our Story", href: "/story" },
  ],
  announcement: "Handcrafted in India · Free shipping on orders over ₹2,999",
} as const;
