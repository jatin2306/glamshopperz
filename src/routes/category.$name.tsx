import { createFileRoute, Link } from "@tanstack/react-router";
import { Header, Footer } from "@/components/shop/layout";
import { ProductCard } from "@/components/shop/product-card";
import { PRODUCTS, byCategory } from "@/lib/shop-data";
import { SlidersHorizontal, ChevronDown } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/category/$name")({
  head: ({ params }) => ({
    meta: [
      { title: `${decodeURIComponent(params.name).replace(/-/g, " ")} — Bloom` },
      { name: "description", content: `Shop premium ${params.name.replace(/-/g, " ")} at Bloom. Free shipping, COD & easy returns.` },
    ],
  }),
  component: Category,
});

function Category() {
  const { name } = Route.useParams();
  const label = name.replace(/-/g, " ").replace(/\b\w/g, (c: string) => c.toUpperCase());
  const list = byCategory(label);
  const products = list.length ? [...list, ...PRODUCTS] : PRODUCTS;
  const [openFilters, setOpenFilters] = useState(false);

  return (
    <div className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-7xl px-4 pt-8">
        <nav className="text-xs text-muted-foreground flex gap-1.5">
          <Link to="/" className="hover:text-primary">Home</Link><span>/</span><span className="text-foreground">{label}</span>
        </nav>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-semibold">{label}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{products.length} products · Handpicked with love</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setOpenFilters((v) => !v)} className="md:hidden inline-flex items-center gap-2 rounded-full border px-4 h-10 text-sm">
              <SlidersHorizontal className="h-4 w-4" /> Filters
            </button>
            <button className="inline-flex items-center gap-2 rounded-full border px-4 h-10 text-sm">
              Sort: Popular <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 grid md:grid-cols-[260px_1fr] gap-8">
        <aside className={`${openFilters ? "block" : "hidden"} md:block space-y-6`}>
          <FilterGroup title="Category" items={["Hair Clips","Hair Bands","Scrunchies","Earrings","Necklaces","Bracelets"]} />
          <FilterGroup title="Price" items={["Under ₹299","₹299 – ₹599","₹599 – ₹999","₹999+"]} />
          <FilterGroup title="Color" items={["Pink","Gold","Silver","Black","Pearl"]} />
          <FilterGroup title="Rating" items={["4★ & above","3★ & above"]} />
          <FilterGroup title="Discount" items={["30% & above","50% & above","70% & above"]} />
        </aside>
        <div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar mb-6 pb-1">
            {["All","Under ₹299","New","Bestseller","Combo","Flash Sale"].map((t, i) => (
              <button key={t} className={`shrink-0 rounded-full px-4 h-9 text-xs font-medium border ${i===0?"bg-foreground text-background border-foreground":"hover:border-primary hover:text-primary"}`}>{t}</button>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
            {products.slice(0, 24).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="mt-10 flex justify-center">
            <button className="rounded-full border px-6 h-11 text-sm font-medium hover:border-primary hover:text-primary">Load more</button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function FilterGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border bg-card p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm font-semibold">{title}</div>
        <ChevronDown className="h-4 w-4" />
      </div>
      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i}>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" className="h-4 w-4 rounded accent-primary" />
              <span className="text-muted-foreground">{i}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
