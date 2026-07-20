import { Link } from "@tanstack/react-router";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { CATEGORIES } from "@/lib/shop-data";

const nav = [
  { label: "New In", to: "/category/$name", params: { name: "earrings" } },
  {
    label: "Hair",
    mega: [
      "Hair Clips",
      "Hair Clutches",
      "Hair Bands",
      "Scrunchies",
      "Rubber Bands",
    ],
  },
  { label: "Jewellery", mega: ["Earrings", "Necklaces", "Bracelets"] },
  { label: "Offers", to: "/offers" },
  { label: "About", to: "/about" },
];

export function AnnouncementBar() {
  return (
    <div className="bg-foreground text-background text-xs">
      <div className="mx-auto max-w-7xl px-4 py-2 flex items-center justify-center gap-6 overflow-hidden whitespace-nowrap">
        <span>✨ Free shipping over ₹499</span>
        <span className="hidden sm:inline">•</span>
        <span className="hidden sm:inline">COD available across India</span>
        <span className="hidden md:inline">•</span>
        <span className="hidden md:inline">Flat 20% off — code BLOOM20</span>
      </div>
    </div>
  );
}

export function Header() {
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 glass-card border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 h-16 flex items-center gap-4">
          <button
            className="md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link
            to="/"
            className="font-display text-2xl font-bold tracking-tight"
          >
            bloom<span className="text-primary">.</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1 ml-8">
            {nav.map((n) => (
              <div
                key={n.label}
                className="relative"
                onMouseEnter={() => setOpenMega(n.mega ? n.label : null)}
                onMouseLeave={() => setOpenMega(null)}
              >
                {n.to ? (
                  <Link
                    to={n.to}
                    params={n.params as any}
                    className="px-3 py-2 text-sm font-medium hover:text-primary transition"
                  >
                    {n.label}
                  </Link>
                ) : (
                  <button className="px-3 py-2 text-sm font-medium hover:text-primary transition inline-flex items-center gap-1">
                    {n.label} <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                )}
                {n.mega && openMega === n.label && (
                  <div className="absolute top-full left-0 pt-2">
                    <div className="w-[520px] rounded-3xl glass-card shadow-hover p-6 grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-[11px] font-semibold tracking-wider text-muted-foreground mb-3">
                          SHOP BY
                        </div>
                        <ul className="space-y-2">
                          {n.mega.map((m) => (
                            <li key={m}>
                              <Link
                                to="/category/$name"
                                params={{
                                  name: m.toLowerCase().replace(/\s+/g, "-"),
                                }}
                                className="text-sm hover:text-primary transition"
                              >
                                {m}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Link
                        to="/offers"
                        className="relative rounded-2xl overflow-hidden aspect-[4/3]"
                      >
                        <img
                          src={CATEGORIES[0].image}
                          className="absolute inset-0 h-full w-full object-cover"
                          alt=""
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-3 left-3 text-white">
                          <div className="text-[10px] tracking-widest">
                            LIMITED
                          </div>
                          <div className="font-display text-lg font-semibold">
                            Flash Sale
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <Link
              to="/search"
              className="h-10 px-3 rounded-full hover:bg-secondary transition inline-flex items-center gap-2 text-sm text-muted-foreground"
            >
              <Search className="h-4 w-4" />
              <span className="hidden lg:inline">Search 5000+ products</span>
            </Link>
            <Link
              to="/account/wishlist"
              className="h-10 w-10 grid place-items-center rounded-full hover:bg-secondary transition"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />
            </Link>
            <Link
              to="/account"
              className="h-10 w-10 grid place-items-center rounded-full hover:bg-secondary transition"
              aria-label="Account"
            >
              <User className="h-5 w-5" />
            </Link>
            <Link
              to="/cart"
              className="h-10 w-10 grid place-items-center rounded-full hover:bg-secondary transition relative"
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold grid place-items-center">
                2
              </span>
            </Link>
          </div>
        </div>
        {mobileOpen && (
          <div className="md:hidden border-t px-4 py-4 space-y-1">
            {CATEGORIES.map((c) => (
              <Link
                key={c.name}
                to="/category/$name"
                params={{ name: c.name.toLowerCase().replace(/\s+/g, "-") }}
                className="block py-2 text-sm"
                onClick={() => setMobileOpen(false)}
              >
                {c.name}
              </Link>
            ))}
          </div>
        )}
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 py-14 grid gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="font-display text-2xl font-bold">
            bloom<span className="text-primary">.</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-sm">
            Everyday accessories for the modern woman. Curated, considered, and
            made to bloom with you.
          </p>
          <form className="mt-5 flex gap-2 max-w-sm">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 h-11 rounded-full bg-background border px-4 text-sm outline-none focus:ring-2 focus:ring-primary/30"
            />
            <button className="h-11 px-5 rounded-full bg-foreground text-background text-sm font-semibold hover:bg-primary transition">
              Subscribe
            </button>
          </form>
        </div>
        {[
          {
            t: "Shop",
            i: ["New In", "Best Sellers", "Flash Sale", "Combo Deals"],
          },
          { t: "Help", i: ["Track Order", "Shipping", "Returns", "Contact"] },
          { t: "Company", i: ["About", "Sustainability", "Careers", "Press"] },
        ].map((c) => (
          <div key={c.t}>
            <div className="text-[11px] font-semibold tracking-widest text-muted-foreground mb-3">
              {c.t.toUpperCase()}
            </div>
            <ul className="space-y-2 text-sm">
              {c.i.map((x) => (
                <li key={x}>
                  <a className="hover:text-primary transition" href="#">
                    {x}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <div>
            © {new Date().getFullYear()} Bloom Accessories. Handcrafted in
            India.
          </div>
          <div className="flex gap-4">
            <span>UPI</span>
            <span>Razorpay</span>
            <span>COD</span>
            <span>WhatsApp</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
