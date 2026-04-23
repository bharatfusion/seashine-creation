import { d as discountedPrice, a as SAMPLE_PRODUCT_IMAGES, j as jsxRuntimeExports, L as Link, f as formatPrice, c as cn } from "./index-DsaO0ubL.js";
import { B as Badge } from "./badge-DwkejIj-.js";
function ProductCard({
  product,
  index = 0,
  className
}) {
  const hasDiscount = product.discountPercent > 0n;
  const finalPrice = hasDiscount ? discountedPrice(product.basePrice, product.discountPercent) : product.basePrice;
  const imageUrl = product.images.length > 0 ? product.images[0].getDirectURL() : SAMPLE_PRODUCT_IMAGES[product.category] ?? "/assets/images/placeholder.svg";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/products/$productId",
      params: { productId: product.id.toString() },
      className: cn(
        "group block bg-card rounded-xl overflow-hidden card-hover border border-border/60",
        className
      ),
      "data-ocid": `product.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "img-zoom aspect-square bg-muted overflow-hidden relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: imageUrl,
              alt: product.name,
              className: "w-full h-full object-cover",
              loading: "lazy"
            }
          ),
          hasDiscount && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              className: "absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-2 py-0.5",
              "data-ocid": `product.discount_badge.${index + 1}`,
              children: [
                Number(product.discountPercent),
                "% OFF"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-smooth flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-primary text-primary-foreground text-xs font-semibold px-4 py-1.5 rounded-full shadow-md translate-y-2 group-hover:translate-y-0 transition-smooth", children: "View Details" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-snug mb-1 line-clamp-2 group-hover:text-primary transition-smooth", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold text-base", children: formatPrice(finalPrice) }),
            hasDiscount && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm line-through", children: formatPrice(product.basePrice) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 font-medium", children: "Free customization available" })
        ] })
      ]
    }
  );
}
function ProductCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl overflow-hidden border border-border/60 animate-pulse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-square bg-muted" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-muted rounded w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-muted rounded w-1/2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted rounded w-1/3" })
    ] })
  ] });
}
export {
  ProductCardSkeleton as P,
  ProductCard as a
};
