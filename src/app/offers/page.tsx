import type { Metadata } from "next";
import { Header, Footer } from "@/components/shop/layout";
import { ProductCard } from "@/components/shop/product-card";
import { PRODUCTS } from "@/lib/shop-data";
import { Copy, Tag } from "lucide-react";

export const metadata: Metadata = {
  title: "Offers & Coupons",
};

const coupons = [
  { code: "BLOOM20", d: "Flat 20% off", t: "on orders above ₹799" },
  { code: "FIRST10", d: "10% off first order", t: "for new customers" },
  { code: "COMBO50", d: "50% off 2nd item", t: "on combo pairs" },
  { code: "FREESHIP", d: "Free shipping", t: "no minimum" },
];

export default function OffersPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="rounded-[2rem] bg-gradient-to-br from-primary via-primary/80 to-primary/40 text-primary-foreground p-10 md:p-14">
          <div className="text-xs tracking-widest opacity-80">LIMITED TIME</div>
          <h1 className="mt-2 font-display text-4xl md:text-6xl font-semibold">
            Flash Sale — up to 70% off
          </h1>
          <p className="mt-3 opacity-90 max-w-lg">
            Handpicked accessories at their prettiest prices. Ending in 5h 42m.
          </p>
        </div>

        <section className="py-10">
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-6">Your coupons</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {coupons.map((c) => (
              <div
                key={c.code}
                className="relative rounded-3xl border-2 border-dashed border-primary/40 bg-primary/5 p-5"
              >
                <Tag className="h-5 w-5 text-primary" />
                <div className="mt-3 font-display text-xl font-semibold">{c.d}</div>
                <div className="text-xs text-muted-foreground">{c.t}</div>
                <div className="mt-4 flex items-center justify-between rounded-full bg-background border-2 border-dashed border-primary/40 px-3 py-2">
                  <span className="font-mono text-sm font-bold">{c.code}</span>
                  <button className="text-primary text-xs font-semibold inline-flex items-center gap-1">
                    <Copy className="h-3 w-3" /> Copy
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="py-6">
          <h2 className="font-display text-2xl md:text-3xl font-semibold mb-6">Deals on now</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
            {PRODUCTS.slice(0, 12).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
