import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { discountedPrice, formatPrice } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import type { Product } from "../types";
import { SAMPLE_PRODUCT_IMAGES } from "../types";

interface ProductCardProps {
  product: Product;
  index?: number;
  className?: string;
}

export default function ProductCard({
  product,
  index = 0,
  className,
}: ProductCardProps) {
  const hasDiscount = product.discountPercent > 0n;
  const finalPrice = hasDiscount
    ? discountedPrice(product.basePrice, product.discountPercent)
    : product.basePrice;

  const imageUrl =
    product.images.length > 0
      ? product.images[0].getDirectURL()
      : (SAMPLE_PRODUCT_IMAGES[product.category] ??
        "/assets/images/placeholder.svg");

  return (
    <Link
      to="/products/$productId"
      params={{ productId: product.id.toString() }}
      className={cn(
        "group block bg-card rounded-xl overflow-hidden card-hover border border-border/60",
        className,
      )}
      data-ocid={`product.item.${index + 1}`}
    >
      {/* Image */}
      <div className="img-zoom aspect-square bg-muted overflow-hidden relative">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {hasDiscount && (
          <Badge
            className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-2 py-0.5"
            data-ocid={`product.discount_badge.${index + 1}`}
          >
            {Number(product.discountPercent)}% OFF
          </Badge>
        )}
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-smooth flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
          <span className="bg-primary text-primary-foreground text-xs font-semibold px-4 py-1.5 rounded-full shadow-md translate-y-2 group-hover:translate-y-0 transition-smooth">
            View Details
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-display font-semibold text-foreground text-base leading-snug mb-1 line-clamp-2 group-hover:text-primary transition-smooth">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-primary font-semibold text-base">
            {formatPrice(finalPrice)}
          </span>
          {hasDiscount && (
            <span className="text-muted-foreground text-sm line-through">
              {formatPrice(product.basePrice)}
            </span>
          )}
        </div>
        <p className="text-xs text-muted-foreground mt-0.5 font-medium">
          Free customization available
        </p>
      </div>
    </Link>
  );
}

/* Skeleton loader for product cards */
export function ProductCardSkeleton() {
  return (
    <div className="bg-card rounded-xl overflow-hidden border border-border/60 animate-pulse">
      <div className="aspect-square bg-muted" />
      <div className="p-4 space-y-2">
        <div className="h-4 bg-muted rounded w-3/4" />
        <div className="h-4 bg-muted rounded w-1/2" />
        <div className="h-3 bg-muted rounded w-1/3" />
      </div>
    </div>
  );
}
