import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 py-14 grid gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="font-display text-2xl font-bold">
            glamshopperz<span className="text-primary">.</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-sm">{siteConfig.tagline}</p>
          <form className="mt-5 flex gap-2 max-w-sm">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 h-11 rounded-full bg-background border px-4 text-sm outline-none focus:ring-2 focus:ring-primary/30"
            />
            <button className="h-11 px-5 rounded-full bg-foreground text-background text-sm font-semibold hover:bg-primary transition">
              Subscribe
            </button>
          </form>
        </div>
        {[
          {
            t: "Shop",
            i: ["New In", "Best Sellers", "Flash Sale", "Combo Deals"],
          },
          { t: "Help", i: ["Track Order", "Shipping", "Returns", "Contact"] },
          { t: "Company", i: ["About", "Sustainability", "Careers", "Press"] },
        ].map((c) => (
          <div key={c.t}>
            <div className="text-[11px] font-semibold tracking-widest text-muted-foreground mb-3">
              {c.t.toUpperCase()}
            </div>
            <ul className="space-y-2 text-sm">
              {c.i.map((x) => (
                <li key={x}>
                  <a className="hover:text-primary transition" href="#">
                    {x}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <div>
            © {new Date().getFullYear()} {siteConfig.name}. Hair, beauty & lifestyle essentials.
          </div>
          <div className="flex gap-4">
            <span>UPI</span>
            <span>Razorpay</span>
            <span>COD</span>
            <span>WhatsApp</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
