import { Outlet, Link, useRouterState, createFileRoute } from "@tanstack/react-router";
import { Header, Footer } from "@/components/shop/layout";
import { User, Package, Heart, MapPin, LogOut, Truck } from "lucide-react";

export const Route = createFileRoute("/account")({
  component: AccountLayout,
});

const nav = [
  { to: "/account", label: "Profile", icon: User, exact: true },
  { to: "/account/orders", label: "My Orders", icon: Package },
  { to: "/account/wishlist", label: "Wishlist", icon: Heart },
  { to: "/account/track", label: "Track Order", icon: Truck },
];

function AccountLayout() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="font-display text-3xl md:text-4xl font-semibold">My Account</h1>
        <div className="mt-8 grid md:grid-cols-[260px_1fr] gap-8">
          <aside className="space-y-4">
            <div className="rounded-3xl border p-5 flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-primary/10 text-primary grid place-items-center font-semibold">A</div>
              <div>
                <div className="text-sm font-semibold">Ananya Sharma</div>
                <div className="text-xs text-muted-foreground">ananya@bloom.com</div>
              </div>
            </div>
            <nav className="rounded-3xl border p-2">
              {nav.map((n) => {
                const active = n.exact ? path === n.to : path.startsWith(n.to);
                return (
                  <Link key={n.to} to={n.to} className={`flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm transition ${active ? "bg-primary text-primary-foreground font-semibold" : "hover:bg-secondary"}`}>
                    <n.icon className="h-4 w-4" /> {n.label}
                  </Link>
                );
              })}
              <button className="w-full flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm hover:bg-secondary text-muted-foreground">
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </nav>
          </aside>
          <div><Outlet /></div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
