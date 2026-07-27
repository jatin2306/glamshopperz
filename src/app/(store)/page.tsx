import { HomePage } from "@/components/features/home/home-page";
import { getHeroBanners } from "@/lib/data/hero-banners";

export default async function Page() {
  const heroSlides = await getHeroBanners();
  return <HomePage heroSlides={heroSlides} />;
}
