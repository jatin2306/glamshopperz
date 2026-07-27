import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTS, inr } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "My Orders",
};

const orders = [
  {
    id: "GS84920",
    date: "18 Jul 2026",
    status: "Out for delivery",
    total: 1499,
    items: PRODUCTS.slice(0, 3),
    color: "text-primary",
  },
  {
    id: "GS84102",
    date: "02 Jul 2026",
    status: "Delivered",
    total: 799,
    items: PRODUCTS.slice(3, 5),
    color: "text-success",
  },
  {
    id: "GS83201",
    date: "14 Jun 2026",
    status: "Delivered",
    total: 2199,
    items: PRODUCTS.slice(5, 8),
    color: "text-success",
  },
];

export default function OrdersPage() {
  return (
    <div className="space-y-4">
      {orders.map((o) => (
        <div key={o.id} className="rounded-3xl border bg-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs text-muted-foreground">Order #{o.id}</div>
              <div className="text-sm font-semibold">Placed {o.date}</div>
            </div>
            <div className={`text-sm font-semibold ${o.color}`}>{o.status}</div>
          </div>
          <div className="mt-4 flex gap-3 overflow-x-auto no-scrollbar">
            {o.items.map((i) => (
              <div key={i.id} className="flex-shrink-0 w-40">
                <img src={i.image} className="h-40 w-40 rounded-2xl object-cover" alt="" />
                <div className="mt-2 text-xs line-clamp-1">{i.name}</div>
                <div className="text-xs text-muted-foreground">{inr(i.price)}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-4">
            <div className="text-sm">
              Total: <b>{inr(o.total)}</b>
            </div>
            <div className="flex gap-2">
              <Link
                href="/account/track"
                className="rounded-full border px-4 h-9 text-xs font-semibold grid place-items-center hover:border-primary"
              >
                Track
              </Link>
              <button className="rounded-full bg-foreground text-background px-4 h-9 text-xs font-semibold">
                Buy again
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
