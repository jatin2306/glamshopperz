"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Header, Footer } from "@/components/shop/layout";
import { User, Package, Heart, LogOut, Truck } from "lucide-react";

const nav = [
  { href: "/account", label: "Profile", icon: User, exact: true },
  { href: "/account/orders", label: "My Orders", icon: Package },
  { href: "/account/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account/track", label: "Track Order", icon: Truck },
];

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="font-display text-3xl md:text-4xl font-semibold">My Account</h1>
        <div className="mt-8 grid md:grid-cols-[260px_1fr] gap-8">
          <aside className="space-y-4">
            <div className="rounded-3xl border p-5 flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 text-primary grid place-items-center font-semibold">
                A
              </div>
              <div>
                <div className="text-sm font-semibold">Ananya Sharma</div>
                <div className="text-xs text-muted-foreground">ananya@bloom.com</div>
              </div>
            </div>
            <nav className="rounded-3xl border p-2">
              {nav.map((n) => {
                const active = n.exact ? pathname === n.href : pathname.startsWith(n.href);
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm transition ${active ? "bg-primary text-primary-foreground font-semibold" : "hover:bg-secondary"}`}
                  >
                    <n.icon className="h-4 w-4" /> {n.label}
                  </Link>
                );
              })}
              <button className="w-full flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm hover:bg-secondary text-muted-foreground">
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </nav>
          </aside>
          <div>{children}</div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
