import type { Product } from "@/types/shop";
import { CATALOG_SEED, type ShopCategory } from "./catalog-seed";
import { CATEGORIES } from "./categories";

export { CATEGORIES, categorySlug, categoryHref, slugToCategoryName } from "./categories";

const img = (seed: string, w = 800) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=${w}&q=80`;

const categoryImages: Record<ShopCategory, string[]> = {
  "Hair Accessories": [
    "photo-1602173574767-37ac01994b2a",
    "photo-1596944924616-7b38e7cfac36",
    "photo-1608042314453-ae338d80c427",
    "photo-1631160299919-6a2c40d0d3a1",
  ],
  Jewellery: [
    "photo-1611591437281-460bfbe1220a",
    "photo-1535632066927-ab7c9ab60908",
    "photo-1573408301185-9146fe634ad0",
    "photo-1515562141207-7a88fb7ce338",
  ],
  "Makeup & Beauty": [
    "photo-1596462502279-4bf4c754c8d0",
    "photo-1522335789203-aabd1fc54bc9",
    "photo-1487412947147-5cebf100ffc2",
    "photo-1612817288481-6f0f2ea5a1e4",
  ],
  "Bags & Purses": [
    "photo-1590874103328-eac38a683ce7",
    "photo-1548036328-c9fa89d128fa",
    "photo-1584917865442-de89af76a683",
    "photo-1553062407-98eeb64c6a62",
  ],
  "Tissues & Essentials": [
    "photo-1585421516923-e7a029ad7c4d",
    "photo-1612815154859-8746062f1a29",
    "photo-1604719312566-8912b9226c98",
    "photo-1628177142898-93e36e745188",
  ],
};

const VARIANTS = ["", "Premium", "Mini", "Pack of 2", "Set of 3", "Travel size"];

const descriptions: Record<ShopCategory, string> = {
  "Hair Accessories":
    "Gentle on hair, pretty on your wrist — clips, scrunchies, pins and more for everyday glam.",
  Jewellery:
    "Lightweight, hypoallergenic pieces — from everyday studs to party-ready hoops and chains.",
  "Makeup & Beauty":
    "Pigment-rich formulas and pro tools for a flawless base, bold lips and soft glam eyes.",
  "Bags & Purses":
    "Roomy totes, chic slings and smart organisers — carry makeup, jewellery and essentials in style.",
  "Tissues & Essentials":
    "Soft, absorbent tissues and wipes for your bag, vanity, kitchen and travel kit.",
};

function seedRand(i: number) {
  const x = Math.sin(i * 9999) * 10000;
  return x - Math.floor(x);
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function priceRange(category: ShopCategory, r: number) {
  const ranges: Record<ShopCategory, [number, number]> = {
    "Tissues & Essentials": [49, 349],
    "Hair Accessories": [79, 499],
    Jewellery: [149, 1899],
    "Makeup & Beauty": [99, 899],
    "Bags & Purses": [199, 2499],
  };
  const [min, max] = ranges[category];
  return Math.round((min + r * (max - min)) / 10) * 10 + 9;
}

function buildCatalog() {
  const items: { name: string; category: ShopCategory }[] = [...CATALOG_SEED];
  let i = 0;
  while (items.length < 140) {
    const base = CATALOG_SEED[i % CATALOG_SEED.length];
    const variant = VARIANTS[Math.floor(i / CATALOG_SEED.length) % VARIANTS.length];
    const name = variant ? `${variant} ${base.name}` : base.name;
    items.push({ name, category: base.category });
    i++;
  }
  return items;
}

const catalog = buildCatalog();

export const PRODUCTS: Product[] = catalog.map((item, i) => {
  const r = seedRand(i + 1);
  const shots = categoryImages[item.category];
  const mrp = priceRange(item.category, r);
  const price = Math.round(mrp * (0.45 + seedRand(i + 20) * 0.35));
  const badges: Product["badge"][] = [
    "NEW",
    "BESTSELLER",
    "FLASH SALE",
    "TRENDING",
    undefined,
    undefined,
  ];
  const hasShades =
    item.category === "Makeup & Beauty" &&
    /lipstick|foundation|concealer|blush|bronzer|nail polish|eyeshadow|kajal|eyeliner|mascara/i.test(
      item.name,
    );

  return {
    id: `p-${i + 1}`,
    slug: `${slugify(item.name)}-${i + 1}`,
    name: item.name.replace(/\b\w/g, (c) => c.toUpperCase()),
    category: item.category,
    price,
    mrp,
    rating: 3.8 + seedRand(i + 5) * 1.2,
    reviews: Math.floor(20 + seedRand(i + 10) * 800),
    image: img(shots[i % shots.length]),
    hoverImage: img(shots[(i + 1) % shots.length]),
    badge: badges[i % badges.length],
    colors: ["#FF5C8A", "#FFD6E5", "#F1C27D", "#111"],
    sizes: hasShades
      ? ["Rose", "Nude", "Berry", "Coral"]
      : item.category === "Jewellery" || item.category === "Tissues & Essentials"
        ? undefined
        : ["One size"],
    description: descriptions[item.category],
  };
});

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
