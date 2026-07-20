"use client";

import { Header, Footer } from "@/components/shop/layout";
import { ProductCard } from "@/components/shop/product-card";
import { PRODUCTS, CATEGORIES } from "@/lib/shop-data";
import { Search as SearchIcon, TrendingUp } from "lucide-react";
import { useState } from "react";

export default function SearchPage() {
  const [q, setQ] = useState("pearl");
  const results = PRODUCTS.filter((p) => p.name.toLowerCase().includes(q.toLowerCase())).slice(
    0,
    12,
  );
  return (
    <div className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="relative">
          <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full h-14 rounded-full border pl-14 pr-6 text-base outline-none focus:ring-2 focus:ring-primary/30"
            placeholder="Search hair clips, earrings, scrunchies..."
            autoFocus
          />
        </div>

        {!q && (
          <div className="mt-8 space-y-6">
            <div>
              <div className="text-xs font-semibold tracking-widest text-muted-foreground mb-3">
                POPULAR SEARCHES
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Pearl earrings",
                  "Velvet scrunchie",
                  "Gold hair clip",
                  "Layered necklace",
                  "Statement rings",
                ].map((t) => (
                  <button
                    key={t}
                    onClick={() => setQ(t)}
                    className="rounded-full border px-4 h-9 text-sm hover:border-primary hover:text-primary"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold tracking-widest text-muted-foreground mb-3">
                TRENDING CATEGORIES
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {CATEGORIES.slice(0, 4).map((c) => (
                  <div key={c.name} className="relative overflow-hidden rounded-2xl aspect-video">
                    <img
                      src={c.image}
                      className="absolute inset-0 h-full w-full object-cover"
                      alt=""
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 text-white text-sm font-semibold">
                      {c.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {q && (
          <div className="mt-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
              <TrendingUp className="h-4 w-4" /> {results.length} results for "
              <span className="text-foreground font-semibold">{q}</span>"
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
