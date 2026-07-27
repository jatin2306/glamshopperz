import type { Metadata } from "next";
import { CategoryPage } from "@/components/features/category/category-page";
import { CATEGORIES, categorySlug, slugToCategoryName } from "@/lib/data/categories";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ name: categorySlug(category.name) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const label = slugToCategoryName(name);
  return {
    title: label,
    description: `Shop premium ${label.toLowerCase()} at Glamshopperz. Free shipping, COD & easy returns.`,
  };
}

export default async function Page({ params }: Props) {
  const { name } = await params;
  return <CategoryPage name={name} />;
}
