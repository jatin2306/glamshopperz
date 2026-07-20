"use client";

import Link from "next/link";
import { Header, Footer } from "@/components/shop/layout";
import { ProductCard } from "@/components/shop/product-card";
import { findProduct, PRODUCTS, inr, discount } from "@/lib/shop-data";
import {
  Heart,
  ShoppingBag,
  Zap,
  MessageCircle,
  Truck,
  ShieldCheck,
  RotateCcw,
  Star,
  ChevronDown,
  Minus,
  Plus,
} from "lucide-react";
import { useState } from "react";

export default function ProductPage({ slug }: { slug: string }) {
  const p = findProduct(slug);
  const gallery = [p.image, p.hoverImage, PRODUCTS[3].image, PRODUCTS[7].image];
  const [main, setMain] = useState(0);
  const [color, setColor] = useState(0);
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);
  const d = discount(p);
  const similar = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 6);

  return (
    <div className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-7xl px-4 pt-6">
        <nav className="text-xs text-muted-foreground flex gap-1.5">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/category/${p.category.toLowerCase().replace(/\s+/g, "-")}`}
            className="hover:text-primary"
          >
            {p.category}
          </Link>
          <span>/</span>
          <span className="text-foreground line-clamp-1">{p.name}</span>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 grid lg:grid-cols-2 gap-10">
        {/* Gallery */}
        <div className="grid grid-cols-[64px_1fr] gap-3">
          <div className="flex flex-col gap-2">
            {gallery.map((g, i) => (
              <button
                key={i}
                onClick={() => setMain(i)}
                className={`relative overflow-hidden rounded-xl aspect-square border-2 transition ${main === i ? "border-primary" : "border-transparent"}`}
              >
                <img src={g} alt="" className="absolute inset-0 h-full w-full object-cover" />
              </button>
            ))}
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-secondary/40 aspect-[4/5] group">
            <img
              src={gallery[main]}
              alt={p.name}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {p.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-background/95 backdrop-blur px-3 py-1.5 text-[10px] font-bold tracking-wider">
                {p.badge}
              </span>
            )}
            {d > 0 && (
              <span className="absolute right-4 top-4 rounded-full bg-primary text-primary-foreground px-3 py-1.5 text-[11px] font-bold">
                -{d}%
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="text-xs text-muted-foreground uppercase tracking-widest">
            {p.category}
          </div>
          <h1 className="mt-2 font-display text-3xl md:text-4xl font-semibold">{p.name}</h1>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <div className="flex items-center gap-1 rounded-full bg-success/10 text-success px-2.5 py-0.5 font-semibold">
              <Star className="h-3.5 w-3.5 fill-current" /> {p.rating.toFixed(1)}
            </div>
            <span className="text-muted-foreground">{p.reviews} reviews · 2.4k sold</span>
          </div>
          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl font-semibold">{inr(p.price)}</span>
            {p.mrp > p.price && (
              <>
                <span className="text-muted-foreground line-through">{inr(p.mrp)}</span>
                <span className="text-success font-semibold">Save {d}%</span>
              </>
            )}
          </div>
          <div className="mt-1 text-xs text-muted-foreground">Inclusive of all taxes</div>

          {/* Color */}
          <div className="mt-7">
            <div className="text-sm font-semibold mb-2">
              Color: <span className="text-muted-foreground font-normal">Blush</span>
            </div>
            <div className="flex gap-2">
              {p.colors?.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setColor(i)}
                  style={{ background: c }}
                  className={`h-9 w-9 rounded-full border-2 transition ${color === i ? "border-foreground ring-2 ring-primary/30" : "border-border"}`}
                />
              ))}
            </div>
          </div>

          {p.sizes && (
            <div className="mt-6">
              <div className="text-sm font-semibold mb-2">Size</div>
              <div className="flex gap-2">
                {p.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`h-11 min-w-11 rounded-full border px-4 text-sm font-medium ${size === s ? "border-foreground bg-foreground text-background" : "hover:border-primary"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Qty */}
          <div className="mt-6 flex items-center gap-4">
            <div className="text-sm font-semibold">Quantity</div>
            <div className="inline-flex items-center rounded-full border">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="h-11 w-11 grid place-items-center hover:text-primary"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center font-semibold">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="h-11 w-11 grid place-items-center hover:text-primary"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Delivery */}
          <div className="mt-6 rounded-2xl border p-4 space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-primary" /> Delivery by <b>Fri, 24 Jul</b> · Free over
              ₹499
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" /> COD available · Pay on delivery
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4 text-primary" /> Easy 7-day returns
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button className="h-14 rounded-full border-2 border-foreground font-semibold hover:bg-foreground hover:text-background transition inline-flex items-center justify-center gap-2">
              <ShoppingBag className="h-4 w-4" /> Add to Cart
            </button>
            <Link
              href="/checkout"
              className="h-14 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 transition inline-flex items-center justify-center gap-2"
            >
              <Zap className="h-4 w-4" /> Buy Now
            </Link>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <button className="h-12 rounded-full bg-success text-success-foreground font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90 transition">
              <MessageCircle className="h-4 w-4" /> Order on WhatsApp
            </button>
            <button className="h-12 rounded-full border font-medium inline-flex items-center justify-center gap-2 hover:border-primary hover:text-primary transition">
              <Heart className="h-4 w-4" /> Wishlist
            </button>
          </div>

          {/* Accordions */}
          <div className="mt-8 divide-y border-y">
            {[
              { t: "Description", c: p.description },
              {
                t: "Specifications",
                c: "Material: Alloy · Weight: 12g · Handmade · Hypoallergenic · Made in India",
              },
              {
                t: "Shipping & Returns",
                c: "Ships in 24h · Free shipping over ₹499 · 7-day easy returns and exchanges.",
              },
              {
                t: "FAQs",
                c: "Is this hypoallergenic? Yes. Can I gift-wrap? Absolutely — add at checkout.",
              },
            ].map((s, i) => (
              <details key={s.t} open={i === 0} className="group py-4">
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-sm">
                  {s.t} <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.c}</p>
              </details>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="font-display text-2xl md:text-3xl font-semibold">Reviews</h2>
        <div className="mt-6 grid md:grid-cols-[280px_1fr] gap-8">
          <div className="rounded-3xl border p-6 text-center">
            <div className="font-display text-5xl font-semibold">{p.rating.toFixed(1)}</div>
            <div className="flex justify-center gap-0.5 text-primary mt-1">
              {"★".repeat(Math.round(p.rating))}
            </div>
            <div className="text-xs text-muted-foreground mt-1">{p.reviews} reviews</div>
            <div className="mt-4 space-y-2 text-left">
              {[5, 4, 3, 2, 1].map((s) => (
                <div key={s} className="flex items-center gap-2 text-xs">
                  <span className="w-6">{s}★</span>
                  <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full bg-primary"
                      style={{ width: `${s === 5 ? 70 : s === 4 ? 20 : s === 3 ? 7 : 2}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            {[
              {
                n: "Ananya S.",
                r: 5,
                t: "Absolutely gorgeous — worn it every day this week!",
                d: "2 days ago",
              },
              { n: "Priya M.", r: 5, t: "Better than the photos. Feels premium.", d: "5 days ago" },
              {
                n: "Ritu K.",
                r: 4,
                t: "Lovely quality. Slightly smaller than expected.",
                d: "1 week ago",
              },
            ].map((r) => (
              <div key={r.n} className="rounded-2xl border p-5">
                <div className="flex items-center justify-between">
                  <div className="font-semibold text-sm">{r.n}</div>
                  <div className="text-xs text-muted-foreground">{r.d}</div>
                </div>
                <div className="flex gap-0.5 text-primary text-sm mt-1">{"★".repeat(r.r)}</div>
                <p className="mt-2 text-sm">{r.t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Similar */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="font-display text-2xl md:text-3xl font-semibold mb-6">You may also love</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-5">
          {similar.map((s) => (
            <ProductCard key={s.id} product={s} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
