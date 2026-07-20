import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bloom — Women's Fashion Accessories",
    template: "%s — Bloom",
  },
  description:
    "Shop 5000+ handpicked hair clips, scrunchies, earrings and everyday accessories. Free shipping, COD & flat 20% off.",
  authors: [{ name: "Bloom" }],
  openGraph: {
    title: "Bloom — Women's Fashion Accessories",
    description: "Everyday accessories for the modern woman. Curated, considered, made to bloom.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
