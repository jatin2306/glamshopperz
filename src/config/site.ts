export const siteConfig = {
  name: "Glamshopperz",
  domain: "glamshopperz.com",
  couponCode: "GLAMSHOPPERZ20",
  instagram: "@GLAMSHOPPERZ.INDIA",
  description:
    "Shop 10,000+ hair accessories, makeup, jewellery, bags and everyday essentials. Free shipping, COD & flat 20% off.",
  tagline:
    "Hair, beauty & lifestyle essentials for the modern woman — curated, considered, and made to glam with you.",
} as const;

export type NavItem = { label: string; href: string };

/** Short nav links — one line in the header. */
export const mainNav: NavItem[] = [
  { label: "Hair", href: "/category/hair-accessories" },
  { label: "Beauty", href: "/category/makeup-and-beauty" },
  { label: "Jewellery", href: "/category/jewellery" },
  { label: "Bags", href: "/category/bags-and-purses" },
  { label: "Essentials", href: "/category/tissues-and-essentials" },
  { label: "Offers", href: "/offers" },
];

export const accountNav = [
  { href: "/account", label: "Profile", exact: true },
  { href: "/account/orders", label: "My Orders" },
  { href: "/account/wishlist", label: "Wishlist" },
  { href: "/account/track", label: "Track Order" },
] as const;
