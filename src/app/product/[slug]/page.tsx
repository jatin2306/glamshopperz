import type { Metadata } from "next";
import { findProduct, inr } from "@/lib/shop-data";
import ProductPage from "./product-page";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = findProduct(slug);
  return {
    title: p.name,
    description: `${p.name} at ${inr(p.price)}. ${p.description?.slice(0, 120)}`,
    openGraph: { title: p.name, images: [p.image] },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ProductPage slug={slug} />;
}
