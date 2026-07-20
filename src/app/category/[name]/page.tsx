import type { Metadata } from "next";
import CategoryPage from "./category-page";

type Props = { params: Promise<{ name: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const label = decodeURIComponent(name).replace(/-/g, " ");
  return {
    title: label.replace(/\b\w/g, (c) => c.toUpperCase()),
    description: `Shop premium ${name.replace(/-/g, " ")} at Bloom. Free shipping, COD & easy returns.`,
  };
}

export default async function Page({ params }: Props) {
  const { name } = await params;
  return <CategoryPage name={name} />;
}
