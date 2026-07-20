import type { Metadata } from "next";
import { Header, Footer } from "@/components/shop/layout";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact us",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="max-w-2xl">
          <div className="text-xs tracking-widest text-primary font-semibold">GET IN TOUCH</div>
          <h1 className="mt-2 font-display text-5xl md:text-6xl font-semibold">Say hello.</h1>
          <p className="mt-3 text-muted-foreground">
            We usually reply within a few hours — often faster on WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid md:grid-cols-[1fr_360px] gap-8">
          <form className="rounded-3xl border bg-card p-8 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-muted-foreground">Your name</label>
                <input
                  className="w-full h-12 rounded-2xl border px-4 text-sm mt-1"
                  placeholder="Ananya"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground">Email</label>
                <input
                  className="w-full h-12 rounded-2xl border px-4 text-sm mt-1"
                  placeholder="you@bloom.com"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground">Subject</label>
              <input
                className="w-full h-12 rounded-2xl border px-4 text-sm mt-1"
                placeholder="Order #, question, or love note"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground">Message</label>
              <textarea
                rows={5}
                className="w-full rounded-2xl border p-4 text-sm mt-1"
                placeholder="Write to us..."
              />
            </div>
            <button className="rounded-full bg-primary text-primary-foreground px-8 h-12 text-sm font-semibold hover:opacity-90">
              Send message
            </button>
          </form>

          <aside className="space-y-3">
            {[
              {
                i: MessageCircle,
                t: "WhatsApp us",
                d: "+91 98765 43210",
                note: "9 AM – 9 PM daily",
              },
              { i: Mail, t: "Email", d: "hello@bloom.com", note: "Reply within 12h" },
              { i: Phone, t: "Call", d: "+91 22 4200 8080", note: "Mon–Sat, 10–7" },
              { i: MapPin, t: "Studio", d: "Bandra West, Mumbai", note: "By appointment" },
            ].map((c) => (
              <div key={c.t} className="rounded-3xl border p-5 flex items-start gap-3">
                <div className="h-10 w-10 rounded-2xl bg-primary/10 text-primary grid place-items-center shrink-0">
                  <c.i className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">{c.t}</div>
                  <div className="font-semibold">{c.d}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{c.note}</div>
                </div>
              </div>
            ))}
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
}
