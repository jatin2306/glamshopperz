import Link from "next/link";
import { Heart, ShoppingBag, Eye, Star } from "lucide-react";
import { discount, inr } from "@/lib/data/products";
import type { Product } from "@/types/shop";
import { cn } from "@/lib/utils";

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const d = discount(product);
  return (
    <div className={cn("group relative", className)}>
      <Link
        href={`/product/${product.slug}`}
        className="block overflow-hidden rounded-3xl bg-secondary/40 aspect-[4/5] relative"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:opacity-0"
        />
        <img
          src={product.hoverImage}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-background/90 backdrop-blur px-2.5 py-1 text-[10px] font-semibold tracking-wider text-foreground">
            {product.badge}
          </span>
        )}
        {d > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-primary text-primary-foreground px-2.5 py-1 text-[10px] font-bold">
            -{d}%
          </span>
        )}
        <div className="absolute right-3 bottom-3 flex flex-col gap-2 opacity-0 translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">
          <button
            aria-label="Wishlist"
            className="h-9 w-9 grid place-items-center rounded-full bg-background/95 backdrop-blur shadow-soft hover:bg-primary hover:text-primary-foreground transition"
          >
            <Heart className="h-4 w-4" />
          </button>
          <button
            aria-label="Quick view"
            className="h-9 w-9 grid place-items-center rounded-full bg-background/95 backdrop-blur shadow-soft hover:bg-primary hover:text-primary-foreground transition"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
        <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 transition-all group-hover:opacity-100 group-hover:translate-y-0 group-hover:[&]:mr-14">
          <button className="w-full rounded-full bg-foreground text-background py-2.5 text-xs font-semibold tracking-wide hover:bg-primary transition inline-flex items-center justify-center gap-1.5">
            <ShoppingBag className="h-3.5 w-3.5" /> Quick Add
          </button>
        </div>
      </Link>
      <div className="mt-3 px-1">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3 w-3 fill-primary text-primary" />
          <span className="font-medium text-foreground">{product.rating.toFixed(1)}</span>
          <span>({product.reviews})</span>
        </div>
        <Link
          href={`/product/${product.slug}`}
          className="mt-1 block text-sm font-medium line-clamp-1 hover:text-primary transition"
        >
          {product.name}
        </Link>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-sm font-semibold">{inr(product.price)}</span>
          {product.mrp > product.price && (
            <>
              <span className="text-xs text-muted-foreground line-through">{inr(product.mrp)}</span>
              <span className="text-xs font-semibold text-success">{d}% OFF</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
