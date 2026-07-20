"use client";

import Link from "next/link";
import { Header, Footer } from "@/components/shop/layout";
import { PRODUCTS, inr } from "@/lib/shop-data";
import { Minus, Plus, Trash2, Tag, ShieldCheck, Truck } from "lucide-react";
import { useState } from "react";

export default function CartPage() {
  const [items, setItems] = useState(
    PRODUCTS.slice(0, 3).map((p) => ({ ...p, qty: 1, size: "M" })),
  );
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const discountAmt = items.reduce((s, i) => s + (i.mrp - i.price) * i.qty, 0);
  const shipping = subtotal > 499 ? 0 : 49;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="font-display text-3xl md:text-4xl font-semibold">
          Your bag{" "}
          <span className="text-muted-foreground text-lg font-sans">({items.length} items)</span>
        </h1>

        <div className="mt-8 grid lg:grid-cols-[1fr_400px] gap-8">
          <div className="space-y-4">
            {items.map((i, idx) => (
              <div key={i.id} className="flex gap-4 rounded-3xl border p-4 bg-card">
                <img src={i.image} alt="" className="h-28 w-24 object-cover rounded-2xl" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs text-muted-foreground">{i.category}</div>
                      <Link href={`/product/${i.slug}`} className="font-medium hover:text-primary">
                        {i.name}
                      </Link>
                      <div className="text-xs text-muted-foreground mt-1">
                        Size: {i.size} · Blush
                      </div>
                    </div>
                    <button
                      onClick={() => setItems(items.filter((_, j) => j !== idx))}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border">
                      <button
                        onClick={() =>
                          setItems(
                            items.map((x, j) =>
                              j === idx ? { ...x, qty: Math.max(1, x.qty - 1) } : x,
                            ),
                          )
                        }
                        className="h-9 w-9 grid place-items-center"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{i.qty}</span>
                      <button
                        onClick={() =>
                          setItems(items.map((x, j) => (j === idx ? { ...x, qty: x.qty + 1 } : x)))
                        }
                        className="h-9 w-9 grid place-items-center"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{inr(i.price * i.qty)}</div>
                      <div className="text-xs text-muted-foreground line-through">
                        {inr(i.mrp * i.qty)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="rounded-3xl border p-4 flex items-center gap-3">
              <Tag className="h-4 w-4 text-primary" />
              <input
                placeholder="Apply coupon (try BLOOM20)"
                className="flex-1 bg-transparent outline-none text-sm"
              />
              <button className="rounded-full bg-foreground text-background px-4 h-9 text-xs font-semibold">
                Apply
              </button>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 h-fit rounded-3xl border p-6 bg-card space-y-4">
            <div className="font-semibold">Order summary</div>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd>{inr(subtotal)}</dd>
              </div>
              <div className="flex justify-between text-success">
                <dt>Savings</dt>
                <dd>-{inr(discountAmt)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Shipping</dt>
                <dd>{shipping === 0 ? "FREE" : inr(shipping)}</dd>
              </div>
              <div className="border-t pt-3 flex justify-between font-semibold text-base">
                <dt>Total</dt>
                <dd>{inr(total)}</dd>
              </div>
            </dl>
            <Link
              href="/checkout"
              className="block text-center h-12 rounded-full bg-primary text-primary-foreground font-semibold leading-[3rem] hover:opacity-90 transition"
            >
              Checkout securely
            </Link>
            <div className="text-xs text-muted-foreground flex items-center gap-2 justify-center">
              <ShieldCheck className="h-3.5 w-3.5" /> 100% secure payments
            </div>
            <div className="text-xs text-muted-foreground flex items-center gap-2 justify-center">
              <Truck className="h-3.5 w-3.5" /> Delivers by Fri, 24 Jul
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
}
