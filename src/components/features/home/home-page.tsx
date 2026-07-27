"use client";

import Link from "next/link";
import { ProductCard } from "@/components/shop/product-card";
import { CATEGORIES, PRODUCTS, categorySlug } from "@/lib/data/products";
import { HeroCarousel } from "@/components/features/home/hero-carousel";
import { ArrowRight, Truck, ShieldCheck, RotateCcw, Instagram } from "lucide-react";
import { useEffect, useState } from "react";
import type { HeroBanner } from "@/types/home-banner";

function FlashCountdown() {
  const [t, setT] = useState({ h: 5, m: 42, s: 18 });
  useEffect(() => {
    const id = setInterval(() => {
      setT((p) => {
        let { h, m, s } = p;
        s--;
        if (s < 0) {
          s = 59;
          m--;
        }
        if (m < 0) {
          m = 59;
          h--;
        }
        if (h < 0) {
          h = 0;
          m = 0;
          s = 0;
        }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="flex items-center gap-1.5 font-mono text-sm">
      {(["h", "m", "s"] as const).map((k, i) => (
        <span key={k} className="flex items-center gap-1.5">
          <span className="rounded-lg bg-foreground text-background px-2 py-1 tabular-nums font-bold">
            {pad(t[k])}
          </span>
          {i < 2 && <span className="text-foreground/60">:</span>}
        </span>
      ))}
    </div>
  );
}

function Section({
  title,
  kicker,
  action,
  children,
}: {
  title: string;
  kicker?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          {kicker && (
            <div className="text-[11px] font-semibold tracking-widest text-primary mb-1">
              {kicker}
            </div>
          )}
          <h2 className="font-display text-2xl md:text-3xl font-semibold">{title}</h2>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function HomePage({ heroSlides }: { heroSlides?: HeroBanner[] }) {
  const flash = PRODUCTS.slice(0, 6);
  const newArrivals = PRODUCTS.slice(6, 12);
  const trending = PRODUCTS.slice(12, 18);
  const bestsellers = PRODUCTS.slice(18, 24);

  return (
    <>
      <HeroCarousel slides={heroSlides} />

      <section className="mx-auto max-w-7xl px-4 pb-4">
        <div className="flex flex-wrap justify-center gap-6 text-xs text-muted-foreground border-b border-border pb-6">
          <div className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-primary" /> Free shipping ₹499+
          </div>
          <div className="flex items-center gap-2">
            <RotateCcw className="h-4 w-4 text-primary" /> 7-day returns
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-primary" /> COD available
          </div>
        </div>
      </section>

      {/* Categories */}
      <Section
        kicker="SHOP BY CATEGORY"
        title="Everything you need, one store"
        action={
          <Link
            href="/search"
            className="text-sm font-medium hover:text-primary inline-flex items-center gap-1"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        }
      >
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-5">
          {CATEGORIES.map((c) => (
            <Link
              key={c.name}
              href={`/category/${categorySlug(c.name)}`}
              className="group relative overflow-hidden rounded-3xl aspect-[4/5] bg-secondary"
            >
              <img
                src={c.image}
                alt={c.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 text-white">
                <div className="font-display text-lg font-semibold">{c.name}</div>
                <div className="text-xs opacity-80">{c.count}+ styles</div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Flash Sale */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="rounded-[2rem] bg-gradient-to-br from-primary/10 via-primary-soft to-background p-6 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-3 py-1 text-[11px] font-bold tracking-wider">
                ⚡ FLASH SALE
              </div>
              <h2 className="mt-3 font-display text-2xl md:text-3xl font-semibold">
                Up to 70% off — ending soon
              </h2>
            </div>
            <FlashCountdown />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-5">
            {flash.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <Section
        kicker="JUST DROPPED"
        title="New arrivals"
        action={
          <Link
            href="/category/makeup-and-beauty"
            className="text-sm font-medium hover:text-primary inline-flex items-center gap-1"
          >
            See all <ArrowRight className="h-4 w-4" />
          </Link>
        }
      >
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-5">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Section>

      {/* Combo deals */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              t: "Beauty Starter Kit",
              d: "Lipstick, kajal & sponge",
              img:
                PRODUCTS.find((p) => p.name.toLowerCase().includes("lipstick"))?.image ??
                PRODUCTS[0].image,
              price: "From ₹499",
            },
            {
              t: "Hair + Jewellery Combo",
              d: "Scrunchie, clips & studs",
              img:
                PRODUCTS.find((p) => p.name.toLowerCase().includes("scrunchie"))?.image ??
                PRODUCTS[1].image,
              price: "₹599",
            },
            {
              t: "Bag Essentials Pack",
              d: "Pouch, tissues & wet wipes",
              img:
                PRODUCTS.find((p) => p.name.toLowerCase().includes("cosmetic pouch"))?.image ??
                PRODUCTS[2].image,
              price: "₹399",
            },
          ].map((c) => (
            <div
              key={c.t}
              className="relative overflow-hidden rounded-3xl aspect-[16/10] group cursor-pointer"
            >
              <img
                src={c.img}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute inset-x-6 bottom-6 text-white">
                <div className="text-[11px] tracking-widest">COMBO OFFER</div>
                <div className="font-display text-2xl font-semibold mt-1">{c.t}</div>
                <div className="text-sm opacity-90">{c.d}</div>
                <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold">
                  {c.price} <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Section kicker="TRENDING NOW" title="What everyone's loving">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-5">
          {trending.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Section>

      <Section kicker="BEST SELLERS" title="Loved by 50,000+ women">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-5">
          {bestsellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Section>

      {/* Reviews */}
      <Section kicker="REAL WOMEN, REAL WORDS" title="What our customers say">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              n: "Ananya S.",
              t: "Love the satin scrunchies and makeup pouch — perfect for my daily bag.",
              r: 5,
            },
            {
              n: "Priya M.",
              t: "Ordered lipstick, kajal and wet wipes together. Fast delivery, cute packaging.",
              r: 5,
            },
            {
              n: "Ritu K.",
              t: "The hoop earrings and hair claw are my new everyday staples. So lightweight!",
              r: 5,
            },
          ].map((r) => (
            <div key={r.n} className="rounded-3xl border bg-card p-6 shadow-card">
              <div className="flex gap-0.5 text-primary">{"★".repeat(r.r)}</div>
              <p className="mt-3 text-sm">"{r.t}"</p>
              <div className="mt-4 text-xs font-semibold">— {r.n}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Instagram */}
      <Section
        kicker="@GLAMSHOPPERZ.INDIA"
        title="Style diaries"
        action={
          <a className="text-sm inline-flex items-center gap-1 hover:text-primary" href="#">
            <Instagram className="h-4 w-4" /> Follow
          </a>
        }
      >
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {PRODUCTS.slice(24, 30).map((p) => (
            <a
              key={p.id}
              href="#"
              className="group relative overflow-hidden rounded-2xl aspect-square"
            >
              <img
                src={p.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition grid place-items-center">
                <Instagram className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition" />
              </div>
            </a>
          ))}
        </div>
      </Section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="rounded-[2rem] bg-foreground text-background p-10 md:p-14 text-center">
          <div className="text-[11px] tracking-widest opacity-70">JOIN THE CLUB</div>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-semibold">
            Get 10% off your first order
          </h2>
          <p className="mt-3 text-sm md:text-base opacity-80 max-w-md mx-auto">
            Early access to drops, private sales & love notes — straight to your inbox.
          </p>
          <form className="mt-7 flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="you@glamshopperz.com"
              className="flex-1 h-12 rounded-full bg-background/10 border border-white/20 px-5 text-sm outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-background/50"
            />
            <button className="h-12 px-7 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
