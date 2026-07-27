"use client";

import Link from "next/link";
import { memo, useState } from "react";
import { Search, Heart, ShoppingBag, User, Menu, X } from "lucide-react";
import { mainNav } from "@/config/site";
import { CATEGORIES, categoryHref } from "@/lib/data/categories";
import { AnnouncementBar } from "./announcement-bar";

function HeaderComponent() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 bg-background border-b border-border shadow-sm">
        <div className="mx-auto max-w-7xl px-4 h-14 lg:h-16 flex items-center gap-3 lg:gap-5 min-w-0">
          <button
            className="lg:hidden shrink-0"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link
            href="/"
            prefetch
            className="font-display text-lg sm:text-xl lg:text-2xl font-bold tracking-tight shrink-0"
          >
            glamshopperz<span className="text-primary">.</span>
          </Link>

          <nav className="hidden lg:block shrink-0">
            <ul className="flex items-center">
              {mainNav.map((n) => (
                <li key={n.label}>
                  <Link
                    href={n.href}
                    prefetch
                    className="px-2.5 xl:px-3 py-2 text-sm font-medium whitespace-nowrap hover:text-primary transition"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/search"
            prefetch
            className="flex flex-1 min-w-0 max-w-sm lg:max-w-xs xl:max-w-md h-9 lg:h-10 px-3 lg:px-4 rounded-full border bg-secondary/40 hover:bg-secondary transition items-center gap-2 text-sm text-muted-foreground"
          >
            <Search className="h-4 w-4 shrink-0" />
            <span className="truncate hidden sm:inline">Search products</span>
          </Link>

          <div className="flex items-center gap-0.5 shrink-0">
            <Link
              href="/account/wishlist"
              prefetch
              className="hidden sm:grid h-10 w-10 place-items-center rounded-full hover:bg-secondary transition"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />
            </Link>
            <Link
              href="/account"
              prefetch
              className="hidden sm:grid h-10 w-10 place-items-center rounded-full hover:bg-secondary transition"
              aria-label="Account"
            >
              <User className="h-5 w-5" />
            </Link>
            <Link
              href="/cart"
              prefetch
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
          <div className="lg:hidden border-t px-4 py-4 max-h-[70vh] overflow-y-auto">
            <ul className="space-y-1">
              {mainNav.map((n) => (
                <li key={n.label}>
                  <Link
                    href={n.href}
                    prefetch
                    className="block py-2.5 text-sm font-medium"
                    onClick={() => setMobileOpen(false)}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t">
              <div className="text-[11px] font-semibold tracking-wider text-muted-foreground mb-2">
                ALL CATEGORIES
              </div>
              <ul className="space-y-1">
                {CATEGORIES.map((c) => (
                  <li key={c.name}>
                    <Link
                      href={categoryHref(c.name)}
                      prefetch
                      className="block py-2 text-sm text-muted-foreground"
                      onClick={() => setMobileOpen(false)}
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

export const Header = memo(HeaderComponent);
