import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTS, inr } from "@/lib/shop-data";
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  Package,
  Tag,
  Image as ImageIcon,
  FileSpreadsheet,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  IndianRupee,
  Search,
  Bell,
  Upload,
  Download,
  MoreHorizontal,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Admin",
};

const nav = [
  { i: LayoutDashboard, t: "Dashboard", active: true },
  { i: ShoppingBag, t: "Orders", badge: 12 },
  { i: Package, t: "Products" },
  { i: Tag, t: "Categories" },
  { i: Users, t: "Customers" },
  { i: Tag, t: "Coupons" },
  { i: ImageIcon, t: "Banners" },
  { i: FileSpreadsheet, t: "Import / Export" },
  { i: TrendingUp, t: "Reports" },
];

const stats = [
  { l: "Revenue", v: "₹8,42,190", d: "+12.4%", up: true },
  { l: "Orders", v: "1,284", d: "+8.1%", up: true },
  { l: "Customers", v: "24,190", d: "+4.2%", up: true },
  { l: "Avg. order", v: "₹656", d: "-2.1%", up: false },
];

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="grid grid-cols-[260px_1fr] min-h-screen">
        <aside className="border-r bg-background p-5">
          <Link href="/" className="font-display text-2xl font-bold">
            bloom<span className="text-primary">.</span>{" "}
            <span className="text-xs font-sans text-muted-foreground">admin</span>
          </Link>
          <nav className="mt-8 space-y-1">
            {nav.map((n) => (
              <button
                key={n.t}
                className={`w-full flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition ${n.active ? "bg-primary text-primary-foreground font-semibold" : "hover:bg-secondary"}`}
              >
                <n.i className="h-4 w-4" />
                <span className="flex-1 text-left">{n.t}</span>
                {n.badge && (
                  <span
                    className={`text-[10px] font-bold rounded-full px-2 py-0.5 ${n.active ? "bg-primary-foreground/20" : "bg-primary text-primary-foreground"}`}
                  >
                    {n.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </aside>

        <main>
          <header className="h-16 border-b bg-background/80 backdrop-blur px-6 flex items-center gap-4 sticky top-0 z-10">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                placeholder="Search orders, products, customers..."
                className="w-full h-10 rounded-full border pl-10 pr-4 text-sm bg-secondary/50 outline-none"
              />
            </div>
            <button className="h-10 w-10 grid place-items-center rounded-full hover:bg-secondary relative">
              <Bell className="h-4 w-4" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary" />
            </button>
            <div className="h-9 w-9 rounded-full bg-primary/10 text-primary grid place-items-center font-semibold text-sm">
              A
            </div>
          </header>

          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-display text-3xl font-semibold">Good morning, Admin</h1>
                <p className="text-sm text-muted-foreground">
                  Here's what's happening in your store today.
                </p>
              </div>
              <div className="flex gap-2">
                <button className="rounded-full border px-4 h-10 text-xs font-semibold inline-flex items-center gap-2">
                  <Upload className="h-3.5 w-3.5" /> Import Excel
                </button>
                <button className="rounded-full bg-foreground text-background px-4 h-10 text-xs font-semibold inline-flex items-center gap-2">
                  <Download className="h-3.5 w-3.5" /> Export
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.l} className="rounded-3xl border bg-background p-5">
                  <div className="text-xs text-muted-foreground">{s.l}</div>
                  <div className="mt-2 font-display text-2xl font-semibold">{s.v}</div>
                  <div
                    className={`mt-2 text-xs font-semibold inline-flex items-center gap-1 ${s.up ? "text-success" : "text-destructive"}`}
                  >
                    {s.up ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}{" "}
                    {s.d} vs last week
                  </div>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 rounded-3xl border bg-background p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="font-semibold">Revenue</div>
                    <div className="text-xs text-muted-foreground">Last 30 days</div>
                  </div>
                  <div className="flex gap-1 rounded-full bg-secondary p-1">
                    {["7d", "30d", "90d"].map((t, i) => (
                      <button
                        key={t}
                        className={`px-3 py-1 text-xs rounded-full ${i === 1 ? "bg-foreground text-background font-semibold" : "text-muted-foreground"}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="h-56 flex items-end gap-2">
                  {Array.from({ length: 30 }, (_, i) => {
                    const h =
                      30 + Math.abs(Math.sin(i * 0.5) * 60) + Math.abs(Math.cos(i * 0.3) * 30);
                    return (
                      <div
                        key={i}
                        className="flex-1 rounded-t-lg bg-gradient-to-t from-primary/30 to-primary"
                        style={{ height: `${h}%` }}
                      />
                    );
                  })}
                </div>
              </div>
              <div className="rounded-3xl border bg-background p-6">
                <div className="font-semibold mb-4">Top categories</div>
                <div className="space-y-3">
                  {[
                    { n: "Earrings", v: 42, c: "bg-primary" },
                    { n: "Hair Clips", v: 28, c: "bg-chart-2" },
                    { n: "Necklaces", v: 18, c: "bg-chart-3" },
                    { n: "Scrunchies", v: 12, c: "bg-chart-4" },
                  ].map((r) => (
                    <div key={r.n}>
                      <div className="flex justify-between text-xs mb-1">
                        <span>{r.n}</span>
                        <span className="font-semibold">{r.v}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-secondary overflow-hidden">
                        <div className={`h-full ${r.c}`} style={{ width: `${r.v}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border bg-background p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="font-semibold">Recent orders</div>
                <button className="text-xs text-primary font-semibold">View all →</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-xs text-muted-foreground text-left">
                      <th className="pb-3 font-medium">Order</th>
                      <th className="pb-3 font-medium">Customer</th>
                      <th className="pb-3 font-medium">Product</th>
                      <th className="pb-3 font-medium">Total</th>
                      <th className="pb-3 font-medium">Status</th>
                      <th className="pb-3 font-medium"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {PRODUCTS.slice(0, 6).map((p, i) => {
                      const stat = [
                        "Delivered",
                        "Processing",
                        "Shipped",
                        "Pending",
                        "Delivered",
                        "Shipped",
                      ][i];
                      const cls = [
                        "bg-success/10 text-success",
                        "bg-chart-4/20 text-chart-4",
                        "bg-primary/10 text-primary",
                        "bg-muted text-muted-foreground",
                        "bg-success/10 text-success",
                        "bg-primary/10 text-primary",
                      ][i];
                      return (
                        <tr key={p.id}>
                          <td className="py-3 font-mono text-xs">#BL{84900 + i}</td>
                          <td className="py-3">
                            {
                              [
                                "Ananya S.",
                                "Priya M.",
                                "Ritu K.",
                                "Neha P.",
                                "Sara J.",
                                "Meera D.",
                              ][i]
                            }
                          </td>
                          <td className="py-3 line-clamp-1 max-w-xs">{p.name}</td>
                          <td className="py-3 font-semibold">{inr(p.price)}</td>
                          <td className="py-3">
                            <span
                              className={`text-[11px] font-semibold rounded-full px-2 py-0.5 ${cls}`}
                            >
                              {stat}
                            </span>
                          </td>
                          <td className="py-3">
                            <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-3xl border bg-background p-6">
                <div className="font-semibold mb-4">Low inventory</div>
                <div className="space-y-3">
                  {PRODUCTS.slice(6, 10).map((p, i) => (
                    <div key={p.id} className="flex items-center gap-3">
                      <img src={p.image} className="h-10 w-10 rounded-xl object-cover" alt="" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm line-clamp-1">{p.name}</div>
                        <div className="text-xs text-muted-foreground">{p.category}</div>
                      </div>
                      <span className="text-xs font-semibold text-destructive">
                        {[3, 5, 2, 8][i]} left
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-3xl border bg-background p-6">
                <div className="font-semibold mb-4">Top customers</div>
                <div className="space-y-3">
                  {["Ananya Sharma", "Priya Menon", "Ritu Kapoor", "Sara Joseph"].map((n, i) => (
                    <div key={n} className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 text-primary grid place-items-center font-semibold text-sm">
                        {n[0]}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm">{n}</div>
                        <div className="text-xs text-muted-foreground">
                          {[24, 18, 15, 12][i]} orders
                        </div>
                      </div>
                      <div className="text-sm font-semibold inline-flex items-center">
                        <IndianRupee className="h-3 w-3" />
                        {[42190, 31200, 28100, 21400][i].toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
