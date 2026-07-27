import type { HeroBanner } from "@/types/home-banner";
import { CATEGORIES } from "./categories";

/** Static banners — swap `getHeroBanners()` for an API call when ready. */
export const HERO_BANNERS: HeroBanner[] = [
  {
    id: "makeup-beauty",
    image: CATEGORIES[1].image,
    imageAlt: "Makeup brushes, lipstick and beauty essentials",
    kicker: "BEAUTY EDIT",
    title: "Makeup &",
    titleHighlight: "beauty essentials",
    description: `${CATEGORIES[1].count}+ picks — kajal, lipstick, brushes, sponges & more.`,
    ctaLabel: "Shop beauty",
    ctaHref: "/category/makeup-and-beauty",
    secondaryCtaLabel: "View offers",
    secondaryCtaHref: "/offers",
    sortOrder: 1,
    active: true,
  },
  {
    id: "hair-accessories",
    image: CATEGORIES[0].image,
    imageAlt: "Hair claws, scrunchies and clips",
    kicker: "HAIR ESSENTIALS",
    title: "Clips, scrunchies &",
    titleHighlight: "everyday hair glam",
    description: "From satin scrunchies to pearl pins — gentle styles for every hair day.",
    ctaLabel: "Shop hair",
    ctaHref: "/category/hair-accessories",
    sortOrder: 2,
    active: true,
  },
  {
    id: "jewellery",
    image: CATEGORIES[2].image,
    imageAlt: "Earrings, necklaces and bangles",
    kicker: "JEWELLERY EDIT",
    title: "Earrings, chains &",
    titleHighlight: "everyday sparkle",
    description: "Lightweight hoops, studs and bangles — hypoallergenic & gift-ready.",
    ctaLabel: "Shop jewellery",
    ctaHref: "/category/jewellery",
    secondaryCtaLabel: "New arrivals",
    secondaryCtaHref: "/category/jewellery",
    sortOrder: 3,
    active: true,
  },
  {
    id: "bags-essentials",
    image: CATEGORIES[3].image,
    imageAlt: "Handbags, pouches and tissue packs",
    kicker: "BAGS & ESSENTIALS",
    title: "Bags, pouches &",
    titleHighlight: "daily must-haves",
    description: "Sling bags, cosmetic pouches, tissues & wipes — everything for bag & home.",
    ctaLabel: "Shop bags",
    ctaHref: "/category/bags-and-purses",
    secondaryCtaLabel: "Shop essentials",
    secondaryCtaHref: "/category/tissues-and-essentials",
    sortOrder: 4,
    active: true,
  },
];

/**
 * Fetch hero banners for the home carousel.
 * Replace the return with `fetch('/api/banners')` when your CMS/API is ready.
 */
export async function getHeroBanners(): Promise<HeroBanner[]> {
  return HERO_BANNERS.filter((b) => b.active !== false).sort(
    (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
  );
}

export function getHeroBannersSync(): HeroBanner[] {
  return HERO_BANNERS.filter((b) => b.active !== false).sort(
    (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
  );
}
