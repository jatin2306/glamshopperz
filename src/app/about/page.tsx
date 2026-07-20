import type { Metadata } from "next";
import { Header, Footer } from "@/components/shop/layout";
import { Heart, Leaf, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Handpicked accessories, made with love — the story behind Bloom.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <section className="mx-auto max-w-4xl px-4 py-16 text-center">
        <div className="text-xs tracking-widest text-primary font-semibold">OUR STORY</div>
        <h1 className="mt-3 font-display text-5xl md:text-7xl font-semibold">
          Little things,
          <br />
          worn beautifully.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
          Bloom began in 2023 in a tiny Mumbai studio — one designer, one thousand ribbon samples,
          and a very patient cat. Today, we're a small team of women designing accessories that feel
          personal, considered and easy to love.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-[2rem] aspect-[21/9]">
          <img
            src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1600&q=80"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-3 gap-5">
        {[
          {
            i: Heart,
            t: "Softly designed",
            d: "Every piece is drawn, prototyped and worn before it reaches you.",
          },
          {
            i: Leaf,
            t: "Thoughtfully made",
            d: "Recyclable packaging, small-batch runs, no waste.",
          },
          {
            i: Sparkles,
            t: "Fairly priced",
            d: "Direct from our studio to your dresser — no middlemen.",
          },
        ].map((v) => (
          <div key={v.t} className="rounded-3xl border p-8 text-center">
            <div className="mx-auto h-12 w-12 rounded-2xl bg-primary/10 text-primary grid place-items-center">
              <v.i className="h-6 w-6" />
            </div>
            <div className="mt-4 font-display text-xl font-semibold">{v.t}</div>
            <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        {[
          ["50k+", "Happy customers"],
          ["5000+", "Products"],
          ["4.8★", "Rating"],
          ["24hr", "Dispatch"],
        ].map(([n, l]) => (
          <div key={l} className="rounded-3xl border p-8">
            <div className="font-display text-4xl font-semibold text-primary">{n}</div>
            <div className="mt-1 text-xs text-muted-foreground tracking-widest">{l}</div>
          </div>
        ))}
      </section>
      <Footer />
    </div>
  );
}
