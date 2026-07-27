import type { Metadata } from "next";
import { ProductCard } from "@/components/shop/product-card";
import { PRODUCTS } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Wishlist",
};

export default function WishlistPage() {
  const items = PRODUCTS.slice(2, 10);
  return (
    <div>
      <div className="text-sm text-muted-foreground mb-4">{items.length} saved items</div>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
