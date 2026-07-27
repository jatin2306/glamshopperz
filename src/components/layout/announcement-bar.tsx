import { siteConfig } from "@/config/site";

export function AnnouncementBar() {
  return (
    <div className="bg-foreground text-background text-xs">
      <div className="mx-auto max-w-7xl px-4 py-2 flex items-center justify-center gap-6 overflow-hidden whitespace-nowrap">
        <span>✨ Free shipping over ₹499</span>
        <span className="hidden sm:inline">•</span>
        <span className="hidden sm:inline">COD available across India</span>
        <span className="hidden md:inline">•</span>
        <span className="hidden md:inline">Flat 20% off — code {siteConfig.couponCode}</span>
      </div>
    </div>
  );
}
