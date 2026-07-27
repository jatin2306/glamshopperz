"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { CarouselApi } from "@/components/ui/carousel";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import type { HeroBanner } from "@/types/home-banner";
import { getHeroBannersSync } from "@/lib/data/hero-banners";

type HeroCarouselProps = {
  /** Pass slides from a server fetch or API; defaults to static banners. */
  slides?: HeroBanner[];
  autoPlayMs?: number;
};

export function HeroCarousel({
  slides = getHeroBannersSync(),
  autoPlayMs = 5500,
}: HeroCarouselProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  const onSelect = useCallback((carouselApi: CarouselApi) => {
    if (!carouselApi) return;
    setCurrent(carouselApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!api) return;
    onSelect(api);
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api, onSelect]);

  useEffect(() => {
    if (!api || slides.length <= 1) return;
    const timer = window.setInterval(() => api.scrollNext(), autoPlayMs);
    return () => window.clearInterval(timer);
  }, [api, autoPlayMs, slides.length]);

  if (slides.length === 0) return null;

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-2 overflow-hidden">
      <Carousel
        setApi={setApi}
        opts={{ loop: true, align: "start", containScroll: "trimSnaps" }}
        className="relative w-full max-w-full overflow-hidden"
      >
        <CarouselContent className="ml-0 w-full">
          {slides.map((slide) => (
            <CarouselItem key={slide.id} className="pl-0 basis-full min-w-0 shrink-0 grow-0">
              <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl md:rounded-[2rem] bg-secondary aspect-[4/5] sm:aspect-[16/10] md:aspect-[21/9] max-h-[min(540px,72svh)]">
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/15 md:from-black/75 md:via-black/40 md:to-transparent" />
                <div className="relative z-10 flex h-full w-full flex-col justify-end p-5 sm:p-8 md:p-12 lg:p-14 max-w-full sm:max-w-xl">
                  {slide.kicker && (
                    <div className="inline-flex w-fit max-w-full items-center rounded-full bg-white/15 backdrop-blur-sm px-3 py-1.5 text-[10px] sm:text-[11px] font-bold tracking-widest text-white">
                      {slide.kicker}
                    </div>
                  )}
                  <h1 className="mt-3 sm:mt-4 font-display text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight text-white break-words">
                    {slide.title}
                    {slide.titleHighlight && (
                      <>
                        <br />
                        <span className="text-primary italic">{slide.titleHighlight}</span>
                      </>
                    )}
                  </h1>
                  {slide.description && (
                    <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-white/85 max-w-md leading-relaxed line-clamp-3 sm:line-clamp-none">
                      {slide.description}
                    </p>
                  )}
                  <div className="mt-5 sm:mt-7 flex flex-wrap gap-2 sm:gap-3">
                    <Link
                      href={slide.ctaHref}
                      prefetch
                      className="rounded-full bg-white text-foreground px-5 sm:px-7 py-2.5 sm:py-3.5 text-xs sm:text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition inline-flex items-center gap-2"
                    >
                      {slide.ctaLabel} <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </Link>
                    {slide.secondaryCtaLabel && slide.secondaryCtaHref && (
                      <Link
                        href={slide.secondaryCtaHref}
                        prefetch
                        className="rounded-full border-2 border-white/40 text-white px-5 sm:px-7 py-2.5 sm:py-3.5 text-xs sm:text-sm font-semibold hover:bg-white/10 transition"
                      >
                        {slide.secondaryCtaLabel}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => api?.scrollPrev()}
              className="absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-20 h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-background/90 text-foreground shadow-md border border-border/60 grid place-items-center hover:bg-background transition"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
            <button
              type="button"
              onClick={() => api?.scrollNext()}
              className="absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-20 h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-background/90 text-foreground shadow-md border border-border/60 grid place-items-center hover:bg-background transition"
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => api?.scrollTo(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={cn(
                    "h-1.5 sm:h-2 rounded-full transition-all duration-300",
                    current === index
                      ? "w-6 sm:w-8 bg-primary"
                      : "w-1.5 sm:w-2 bg-white/50 hover:bg-white/80",
                  )}
                />
              ))}
            </div>
          </>
        )}
      </Carousel>
    </section>
  );
}
