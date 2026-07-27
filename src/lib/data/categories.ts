import type { Category } from "@/types/shop";
import { SHOP_CATEGORIES } from "./catalog-seed";

const img = (seed: string, w = 800) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=${w}&q=80`;

export const CATEGORIES: Category[] = [
  {
    name: "Hair Accessories",
    image: img("photo-1602173574767-37ac01994b2a"),
    count: 840,
  },
  {
    name: "Makeup & Beauty",
    image: img("photo-1596462502279-4bf4c754c8d0"),
    count: 1260,
  },
  {
    name: "Jewellery",
    image: img("photo-1611591437281-460bfbe1220a"),
    count: 920,
  },
  {
    name: "Bags & Purses",
    image: img("photo-1590874103328-eac38a683ce7"),
    count: 560,
  },
  {
    name: "Tissues & Essentials",
    image: img("photo-1585421516923-e7a029ad7c4d"),
    count: 380,
  },
];

export function categorySlug(name: string) {
  return name.toLowerCase().replace(/&/g, "and").replace(/\s+/g, "-");
}

export function categoryHref(name: string) {
  return `/category/${categorySlug(name)}`;
}

export function slugToCategoryName(slug: string) {
  const decoded = decodeURIComponent(slug).toLowerCase();
  const match = SHOP_CATEGORIES.find((c) => categorySlug(c) === decoded);
  if (match) return match;
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
