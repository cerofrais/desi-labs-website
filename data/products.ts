export type Product = {
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  /** Optional strike-through price */
  compareAt?: number;
  collection: "tanjore" | "kolam" | "everyday";
  art: string;
  description: string;
  details: string[];
  sizes: string[];
  images: string[];
  badge?: string;
  inStock: boolean;
};

/**
 * Product catalog. Images currently point at the lifestyle shots
 * you provided — drop dedicated product photos into
 * /public/images/products and update the `images` arrays.
 */
export const products: Product[] = [
  {
    slug: "bal-krishna-stripe-shirt",
    name: "Bal Krishna Stripe Shirt",
    subtitle: "Hand-painted Tanjore pocket",
    price: 3499,
    compareAt: 3999,
    collection: "tanjore",
    art: "Bal Krishna",
    description:
      "A relaxed unisex shirt in fine pin-stripe cotton, with a hand-painted Tanjore-style Bal Krishna on the chest pocket. Each piece is painted by hand, so no two are exactly alike.",
    details: [
      "100% breathable cotton",
      "Hand-painted Tanjore art on pocket",
      "Relaxed unisex fit",
      "Coconut-shell buttons",
      "Gentle hand wash, dry in shade",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "/images/lifestyle/shirts-garden.jpeg",
      "/images/lifestyle/shirts-flatlay.jpeg",
    ],
    badge: "Bestseller",
    inStock: true,
  },
  {
    slug: "lotus-vine-white-shirt",
    name: "Lotus Vine White Shirt",
    subtitle: "Hand-painted lotus motif",
    price: 3299,
    collection: "tanjore",
    art: "Lotus Vine",
    description:
      "Crisp white cotton with a delicate hand-painted lotus-and-vine motif on the pocket — soft pinks and gold leaf inspired by temple murals.",
    details: [
      "100% breathable cotton",
      "Hand-painted lotus motif",
      "Relaxed unisex fit",
      "Mother-of-pearl buttons",
      "Gentle hand wash, dry in shade",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "/images/lifestyle/shirts-flatlay.jpeg",
      "/images/lifestyle/shirts-garden.jpeg",
    ],
    inStock: true,
  },
  {
    slug: "kolam-mauve-stripe-shirt",
    name: "Kolam Mauve Stripe Shirt",
    subtitle: "Gold kolam pocket",
    price: 3499,
    collection: "kolam",
    art: "Kolam",
    description:
      "Mauve pin-stripe cotton with a geometric gold kolam hand-painted on the pocket — the threshold art of South Indian homes, carried out into the world.",
    details: [
      "100% breathable cotton",
      "Hand-painted gold kolam",
      "Relaxed unisex fit",
      "Coconut-shell buttons",
      "Gentle hand wash, dry in shade",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "/images/lifestyle/shirts-garden.jpeg",
      "/images/lifestyle/shirts-flatlay.jpeg",
    ],
    inStock: true,
  },
  {
    slug: "peacock-gold-shirt",
    name: "Peacock Gold Shirt",
    subtitle: "Hand-painted peacock",
    price: 3699,
    collection: "tanjore",
    art: "Peacock",
    description:
      "A gilded peacock in full Tanjore glory, hand-painted on soft cotton. Part of the Tanjore Edit — made to order.",
    details: [
      "100% breathable cotton",
      "Hand-painted Tanjore peacock with gold leaf",
      "Relaxed unisex fit",
      "Made to order — ships in 2–3 weeks",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "/images/lifestyle/tanjore-swatch.jpeg",
      "/images/lifestyle/shirts-flatlay.jpeg",
    ],
    badge: "Made to order",
    inStock: true,
  },
  {
    slug: "gajalakshmi-elephant-shirt",
    name: "Gajalakshmi Elephant Shirt",
    subtitle: "Hand-painted elephant",
    price: 3699,
    collection: "tanjore",
    art: "Elephant",
    description:
      "A richly caparisoned temple elephant, hand-painted in blue, gold and vermilion. A statement piece from the Tanjore Edit.",
    details: [
      "100% breathable cotton",
      "Hand-painted Tanjore elephant with gold leaf",
      "Relaxed unisex fit",
      "Made to order — ships in 2–3 weeks",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "/images/lifestyle/tanjore-swatch.jpeg",
      "/images/lifestyle/shirts-garden.jpeg",
    ],
    badge: "Made to order",
    inStock: true,
  },
  {
    slug: "hamsa-swan-shirt",
    name: "Hamsa Swan Shirt",
    subtitle: "Hand-painted swan",
    price: 3499,
    collection: "tanjore",
    art: "Hamsa",
    description:
      "The hamsa — the swan of discernment — hand-painted in soft pinks on white cotton. Quiet, poetic, everyday.",
    details: [
      "100% breathable cotton",
      "Hand-painted hamsa motif",
      "Relaxed unisex fit",
      "Made to order — ships in 2–3 weeks",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "/images/lifestyle/tanjore-swatch.jpeg",
      "/images/lifestyle/shirts-flatlay.jpeg",
    ],
    inStock: false,
  },
];

export const collections = [
  {
    slug: "tanjore",
    name: "Tanjore Edit",
    blurb: "Gold-leaf temple art, hand-painted onto everyday shirts.",
  },
  {
    slug: "kolam",
    name: "Kolam",
    blurb: "Threshold geometry from South Indian homes.",
  },
  {
    slug: "everyday",
    name: "Everyday",
    blurb: "Quiet pieces for carrying culture lightly.",
  },
] as const;

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
