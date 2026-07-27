import type { Metadata } from "next";
import { Package, CheckCircle2, Truck, Home, MapPin, MessageCircle } from "lucide-react";
import { PRODUCTS, inr } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Track Order",
};

const steps = [
  { i: CheckCircle2, t: "Order confirmed", d: "18 Jul, 10:24 AM", done: true },
  { i: Package, t: "Packed with care", d: "19 Jul, 4:12 PM", done: true },
  { i: Truck, t: "Out for delivery", d: "20 Jul, 9:02 AM", done: true, current: true },
  { i: Home, t: "Delivered", d: "Expected today, 6 PM", done: false },
];

export default function TrackPage() {
  const items = PRODUCTS.slice(0, 3);
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border bg-card p-6">
        <input
          placeholder="Enter order ID or tracking number"
          className="w-full h-12 rounded-2xl border px-4 text-sm"
          defaultValue="GS84920"
        />
      </div>

      <div className="rounded-3xl border bg-card p-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="text-xs text-muted-foreground">Order #GS84920</div>
            <div className="font-semibold">Arriving today by 6 PM</div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> Bandra West, Mumbai
            </div>
          </div>
          <a
            href="#"
            className="rounded-full bg-success text-success-foreground px-4 h-10 text-xs font-semibold inline-flex items-center gap-2"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp support
          </a>
        </div>

        <div className="mt-8">
          <div className="relative pl-8">
            <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-border" />
            {steps.map((s, i) => (
              <div key={i} className="relative pb-8 last:pb-0">
                <div
                  className={`absolute -left-[15px] top-0 h-8 w-8 rounded-full grid place-items-center ${s.done ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"} ${s.current ? "ring-4 ring-primary/20" : ""}`}
                >
                  <s.i className="h-4 w-4" />
                </div>
                <div className="ml-6">
                  <div className={`font-semibold text-sm ${s.done ? "" : "text-muted-foreground"}`}>
                    {s.t}
                  </div>
                  <div className="text-xs text-muted-foreground">{s.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-3xl border bg-card p-6">
        <div className="font-semibold mb-4">Items in this order</div>
        <div className="space-y-3">
          {items.map((i) => (
            <div key={i.id} className="flex gap-3 items-center">
              <img src={i.image} className="h-14 w-14 rounded-xl object-cover" alt="" />
              <div className="flex-1 min-w-0">
                <div className="text-sm line-clamp-1">{i.name}</div>
                <div className="text-xs text-muted-foreground">Qty 1 · Size M</div>
              </div>
              <div className="text-sm font-semibold">{inr(i.price)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
