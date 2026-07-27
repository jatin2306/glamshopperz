export type HeroBanner = {
  id: string;
  image: string;
  imageAlt: string;
  kicker?: string;
  title: string;
  titleHighlight?: string;
  description?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  /** For CMS/API ordering */
  sortOrder?: number;
  active?: boolean;
};
