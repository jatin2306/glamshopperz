import type { Metadata } from "next";
import Link from "next/link";
import { Header, Footer } from "@/components/shop/layout";
import { CheckCircle2, Package, Truck, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Order confirmed",
};

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-3xl px-4 py-14 text-center">
        <div className="mx-auto h-20 w-20 rounded-full bg-success/10 grid place-items-center">
          <CheckCircle2 className="h-10 w-10 text-success" />
        </div>
        <h1 className="mt-6 font-display text-4xl md:text-5xl font-semibold">Thank you, Ananya!</h1>
        <p className="mt-3 text-muted-foreground">
          Your order <span className="font-semibold text-foreground">#BL84920</span> is confirmed. A
          gentle note is on its way to your inbox.
        </p>

        <div className="mt-10 rounded-3xl border bg-card p-6 md:p-8 text-left">
          <div className="grid grid-cols-3 gap-4">
            {[
              {
                i: <CheckCircle2 className="h-5 w-5" />,
                t: "Ordered",
                d: "Just now",
                active: true,
              },
              { i: <Package className="h-5 w-5" />, t: "Packed", d: "By tomorrow" },
              { i: <Truck className="h-5 w-5" />, t: "Delivery", d: "Fri, 24 Jul" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div
                  className={`mx-auto h-11 w-11 rounded-full grid place-items-center ${s.active ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}
                >
                  {s.i}
                </div>
                <div className="mt-2 text-sm font-semibold">{s.t}</div>
                <div className="text-xs text-muted-foreground">{s.d}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/account/track"
            className="rounded-full bg-foreground text-background px-6 h-12 text-sm font-semibold inline-flex items-center leading-[3rem]"
          >
            Track order
          </Link>
          <Link
            href="/"
            className="rounded-full border px-6 h-12 text-sm font-semibold inline-flex items-center leading-[3rem]"
          >
            Continue shopping
          </Link>
          <a
            href="#"
            className="rounded-full bg-success text-success-foreground px-6 h-12 text-sm font-semibold inline-flex items-center gap-2 leading-[3rem]"
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>
      </div>
      <Footer />
    </div>
  );
}
