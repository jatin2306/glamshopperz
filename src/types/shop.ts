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

export type Category = {
  name: string;
  image: string;
  count: number;
};
