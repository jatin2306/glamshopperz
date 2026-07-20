"use client";

import Link from "next/link";
import { Header, Footer } from "@/components/shop/layout";
import { PRODUCTS, inr } from "@/lib/shop-data";
import { Check, Gift, CreditCard, Smartphone, Wallet, Truck } from "lucide-react";
import { useState } from "react";

function Card({ num, title, children }: { num: number; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border bg-card p-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="h-7 w-7 rounded-full bg-foreground text-background text-xs font-bold grid place-items-center">
          {num}
        </span>
        <h2 className="font-semibold">{title}</h2>
      </div>
      {children}
    </div>
  );
}

export default function CheckoutPage() {
  const [pay, setPay] = useState("upi");
  const [addr, setAddr] = useState(0);
  const items = PRODUCTS.slice(0, 3);
  const subtotal = items.reduce((s, i) => s + i.price, 0);

  return (
    <div className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="font-display text-3xl md:text-4xl font-semibold">Checkout</h1>
        <p className="text-sm text-muted-foreground mt-1">Almost yours — just a few details.</p>

        <div className="mt-8 grid lg:grid-cols-[1fr_400px] gap-8">
          <div className="space-y-6">
            {/* Login/Guest */}
            <Card num={1} title="Contact">
              <div className="flex gap-2 mb-3">
                <button className="flex-1 h-11 rounded-full bg-foreground text-background text-sm font-semibold">
                  Guest checkout
                </button>
                <Link
                  href="/auth"
                  className="flex-1 h-11 rounded-full border text-sm font-medium grid place-items-center hover:border-primary"
                >
                  Login
                </Link>
              </div>
              <input
                className="w-full h-12 rounded-2xl border px-4 text-sm"
                placeholder="Email or mobile number"
              />
            </Card>

            <Card num={2} title="Shipping address">
              <div className="space-y-2">
                {[
                  {
                    name: "Ananya Sharma",
                    addr: "12 Green Meadow Apt, Bandra West, Mumbai — 400050",
                    phone: "+91 98765 43210",
                    tag: "HOME",
                  },
                  {
                    name: "Ananya Sharma",
                    addr: "Office 402, Godrej BKC, Bandra East, Mumbai — 400051",
                    phone: "+91 98765 43210",
                    tag: "WORK",
                  },
                ].map((a, i) => (
                  <button
                    key={i}
                    onClick={() => setAddr(i)}
                    className={`w-full text-left rounded-2xl border p-4 transition ${addr === i ? "border-primary bg-primary/5" : "hover:border-primary"}`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="font-semibold text-sm">{a.name}</div>
                      <span className="text-[10px] font-bold tracking-wider text-muted-foreground border rounded-full px-2 py-0.5">
                        {a.tag}
                      </span>
                      {addr === i && <Check className="h-4 w-4 text-primary ml-auto" />}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">{a.addr}</div>
                    <div className="text-xs text-muted-foreground">{a.phone}</div>
                  </button>
                ))}
                <button className="w-full rounded-2xl border-2 border-dashed p-4 text-sm text-muted-foreground hover:border-primary hover:text-primary">
                  + Add new address
                </button>
              </div>
            </Card>

            <Card num={3} title="Shipping method">
              <div className="grid gap-2">
                {[
                  { t: "Standard", d: "3–5 days", p: "FREE" },
                  { t: "Express", d: "1–2 days", p: "₹99" },
                ].map((s, i) => (
                  <label
                    key={s.t}
                    className="flex items-center gap-3 rounded-2xl border p-4 cursor-pointer hover:border-primary"
                  >
                    <input
                      type="radio"
                      name="ship"
                      defaultChecked={i === 0}
                      className="accent-primary"
                    />
                    <Truck className="h-4 w-4 text-primary" />
                    <div className="flex-1">
                      <div className="text-sm font-semibold">{s.t}</div>
                      <div className="text-xs text-muted-foreground">{s.d}</div>
                    </div>
                    <div className="font-semibold text-sm">{s.p}</div>
                  </label>
                ))}
              </div>
              <label className="mt-3 flex items-center gap-2 rounded-2xl bg-secondary/50 p-4 cursor-pointer">
                <input type="checkbox" className="accent-primary" />
                <Gift className="h-4 w-4 text-primary" />
                <span className="text-sm">
                  Add gift wrap <span className="text-muted-foreground">(+₹49)</span>
                </span>
              </label>
            </Card>

            <Card num={4} title="Payment">
              <div className="grid gap-2">
                {[
                  {
                    id: "upi",
                    i: <Smartphone className="h-4 w-4" />,
                    t: "UPI",
                    d: "GPay, PhonePe, Paytm",
                  },
                  {
                    id: "razorpay",
                    i: <CreditCard className="h-4 w-4" />,
                    t: "Razorpay",
                    d: "Cards, netbanking, wallets",
                  },
                  {
                    id: "cod",
                    i: <Wallet className="h-4 w-4" />,
                    t: "Cash on Delivery",
                    d: "Pay when you receive",
                  },
                ].map((o) => (
                  <label
                    key={o.id}
                    className={`flex items-center gap-3 rounded-2xl border p-4 cursor-pointer transition ${pay === o.id ? "border-primary bg-primary/5" : "hover:border-primary"}`}
                  >
                    <input
                      type="radio"
                      checked={pay === o.id}
                      onChange={() => setPay(o.id)}
                      className="accent-primary"
                    />
                    <div className="h-9 w-9 grid place-items-center rounded-full bg-secondary">
                      {o.i}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold">{o.t}</div>
                      <div className="text-xs text-muted-foreground">{o.d}</div>
                    </div>
                  </label>
                ))}
              </div>
            </Card>
          </div>

          <aside className="lg:sticky lg:top-24 h-fit rounded-3xl border bg-card p-6 space-y-4">
            <div className="font-semibold">Order summary</div>
            <div className="space-y-3">
              {items.map((i) => (
                <div key={i.id} className="flex gap-3">
                  <div className="relative">
                    <img src={i.image} className="h-14 w-14 rounded-xl object-cover" alt="" />
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-foreground text-background text-[10px] font-bold grid place-items-center">
                      1
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm line-clamp-1">{i.name}</div>
                    <div className="text-xs text-muted-foreground">Size M</div>
                  </div>
                  <div className="text-sm font-semibold">{inr(i.price)}</div>
                </div>
              ))}
            </div>
            <div className="border-t pt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{inr(subtotal)}</span>
              </div>
              <div className="flex justify-between text-success">
                <span>Coupon BLOOM20</span>
                <span>-{inr(Math.round(subtotal * 0.2))}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>FREE</span>
              </div>
              <div className="flex justify-between font-semibold text-base border-t pt-2 mt-2">
                <span>Total</span>
                <span>{inr(subtotal - Math.round(subtotal * 0.2))}</span>
              </div>
            </div>
            <Link
              href="/order-success"
              className="block text-center h-12 rounded-full bg-primary text-primary-foreground font-semibold leading-[3rem] hover:opacity-90 transition"
            >
              Place order · {inr(subtotal - Math.round(subtotal * 0.2))}
            </Link>
            <div className="text-[11px] text-muted-foreground text-center">
              By placing your order you agree to our Terms & Privacy Policy.
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
}
