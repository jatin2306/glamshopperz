export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  image: string;
  hoverImage: string;
  badge?: "NEW" | "BESTSELLER" | "FLASH SALE" | "TRENDING";
  colors?: string[];
  sizes?: string[];
  description?: string;
};

const img = (seed: string, w = 800) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=${w}&q=80`;

// Curated Unsplash IDs of women's fashion accessories
const shots = [
  "photo-1611591437281-460bfbe1220a", // earrings
  "photo-1535632066927-ab7c9ab60908", // necklace
  "photo-1515562141207-7a88fb7ce338", // rings
  "photo-1602173574767-37ac01994b2a", // hair clip
  "photo-1596944924616-7b38e7cfac36", // scrunchie
  "photo-1573408301185-9146fe634ad0", // bracelet
  "photo-1631160299919-6a2c40d0d3a1", // hair accessory
  "photo-1617038220319-276d3cfab638", // pearl earrings
  "photo-1599643477877-530eb83abc8e", // gold jewelry
  "photo-1608042314453-ae338d80c427", // hair pins
  "photo-1620656798932-902ea6bde28d", // pearls
  "photo-1587467512961-120760940315", // flat lay
];

const cats = [
  "Hair Clips",
  "Hair Clutches",
  "Hair Bands",
  "Scrunchies",
  "Earrings",
  "Necklaces",
  "Bracelets",
  "Rubber Bands",
];

const names = [
  "Pearl Blossom",
  "Rose Gold Charm",
  "Velvet Bow",
  "Crystal Drop",
  "Silk Ribbon",
  "Vintage Bloom",
  "Golden Hour",
  "Petal Whisper",
  "Moonstone",
  "Ivory Muse",
  "Amber Glow",
  "Blush Petal",
  "Aurora",
  "Chiffon Dream",
  "Satin Kiss",
];

function seedRand(i: number) {
  const x = Math.sin(i * 9999) * 10000;
  return x - Math.floor(x);
}

export const PRODUCTS: Product[] = Array.from({ length: 48 }, (_, i) => {
  const r = seedRand(i + 1);
  const cat = cats[i % cats.length];
  const name = `${names[i % names.length]} ${cat.replace(/s$/, "")}`;
  const mrp = Math.round((399 + r * 1600) / 10) * 10 + 99;
  const price = Math.round(mrp * (0.4 + seedRand(i + 20) * 0.4));
  const badges: Product["badge"][] = [
    "NEW",
    "BESTSELLER",
    "FLASH SALE",
    "TRENDING",
    undefined,
    undefined,
  ];
  return {
    id: `p-${i + 1}`,
    slug: `${name.toLowerCase().replace(/\s+/g, "-")}-${i + 1}`,
    name,
    category: cat,
    price,
    mrp,
    rating: 3.8 + seedRand(i + 5) * 1.2,
    reviews: Math.floor(20 + seedRand(i + 10) * 800),
    image: img(shots[i % shots.length]),
    hoverImage: img(shots[(i + 3) % shots.length]),
    badge: badges[i % badges.length],
    colors: ["#FF5C8A", "#FFD6E5", "#F1C27D", "#111"],
    sizes: cat === "Earrings" || cat === "Necklaces" ? undefined : ["S", "M", "L"],
    description:
      "Handcrafted with premium materials for an effortless, feminine finish. Lightweight, hypoallergenic and designed to elevate every look — from everyday errands to your best nights out.",
  };
});

export const CATEGORIES = [
  { name: "Hair Clips", image: img(shots[3]), count: 320 },
  { name: "Hair Clutches", image: img(shots[6]), count: 180 },
  { name: "Hair Bands", image: img(shots[9]), count: 245 },
  { name: "Scrunchies", image: img(shots[4]), count: 410 },
  { name: "Earrings", image: img(shots[0]), count: 1240 },
  { name: "Necklaces", image: img(shots[1]), count: 860 },
  { name: "Bracelets", image: img(shots[5]), count: 520 },
  { name: "Rubber Bands", image: img(shots[10]), count: 190 },
];

export const findProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

export const byCategory = (cat: string) =>
  PRODUCTS.filter((p) => p.category.toLowerCase() === cat.toLowerCase());

export const discount = (p: Product) => Math.round(((p.mrp - p.price) / p.mrp) * 100);

export const inr = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
