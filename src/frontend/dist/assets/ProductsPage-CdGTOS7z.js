import { u as useNavigate, b as useSearch, r as reactExports, S as SAMPLE_PRODUCTS, j as jsxRuntimeExports, c as cn, d as discountedPrice, a as SAMPLE_PRODUCT_IMAGES, L as Link, f as formatPrice, e as buildWhatsAppUrl, C as CATEGORY_LABELS } from "./index-DsaO0ubL.js";
import { B as Badge } from "./badge-DwkejIj-.js";
import { B as Button } from "./button-xd3H9jtZ.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-D3yxKnY5.js";
import { I as Input } from "./input-DQlEm6WU.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BwaNeVTr.js";
import { L as Layout } from "./Layout-BX-bgwin.js";
import { P as ProductCardSkeleton } from "./ProductCard-3E1m-KAL.js";
import { c as createLucideIcon, d as useProducts } from "./useBackend-DvtH---2.js";
import { X } from "./x-BWQUqeSD.js";
import { M as MessageCircle } from "./message-circle-Dq7d-q2_.js";
import "./index-CV0Q79oM.js";
import "./index-Jg1QBmf-.js";
import "./index-BMrcuWIv.js";
import "./chevron-down-CKCd7yI7.js";
import "./phone-DdWhWpwO.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode);
const FILTER_TABS = [
  { value: "all", label: "All" },
  { value: "keychain", label: "Keychains" },
  { value: "nameplate", label: "Nameplates" },
  { value: "photoframe", label: "Photo Frames" }
];
const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" }
];
function getEffectivePrice(p) {
  return p.discountPercent > 0n ? discountedPrice(p.basePrice, p.discountPercent) : p.basePrice;
}
function QuickViewModal({
  product,
  open,
  onClose
}) {
  const [imgIdx, setImgIdx] = reactExports.useState(0);
  if (!product) return null;
  const hasDiscount = product.discountPercent > 0n;
  const finalPrice = getEffectivePrice(product);
  const images = product.images.length > 0 ? product.images.map((img) => img.getDirectURL()) : [
    SAMPLE_PRODUCT_IMAGES[product.category] ?? "/assets/images/placeholder.svg"
  ];
  const whatsappUrl = buildWhatsAppUrl(product.name, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    DialogContent,
    {
      className: "max-w-2xl p-0 overflow-hidden rounded-2xl bg-card",
      "data-ocid": "quickview.dialog",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-muted aspect-square sm:aspect-auto sm:h-full min-h-[240px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: images[imgIdx],
              alt: product.name,
              className: "w-full h-full object-cover"
            }
          ),
          hasDiscount && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-2 py-0.5", children: [
            Number(product.discountPercent),
            "% OFF"
          ] }),
          images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 left-0 right-0 flex justify-center gap-2 px-4", children: images.map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": `View image ${i + 1}`,
              onClick: () => setImgIdx(i),
              className: cn(
                "w-8 h-8 rounded-md overflow-hidden border-2 transition-smooth",
                i === imgIdx ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"
              ),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src,
                  alt: "",
                  className: "w-full h-full object-cover"
                }
              )
            },
            src
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 flex flex-col", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-xl leading-snug text-foreground", children: product.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "aria-label": "Close quick view",
                onClick: onClose,
                className: "text-muted-foreground hover:text-foreground transition-smooth mt-0.5 shrink-0",
                "data-ocid": "quickview.close_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" })
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold text-xl", children: formatPrice(finalPrice) }),
            hasDiscount && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm line-through", children: formatPrice(product.basePrice) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "mt-2 w-fit text-xs border-primary/30 text-primary",
              children: CATEGORY_LABELS[product.category]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-4 leading-relaxed line-clamp-4", children: product.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 mt-auto pt-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/products/$productId",
                params: { productId: product.id.toString() },
                onClick: onClose,
                "data-ocid": "quickview.view_details_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth font-semibold", children: "View Full Details" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: whatsappUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                "data-ocid": "quickview.whatsapp_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    className: "w-full border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10 font-semibold transition-smooth",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-4 w-4 mr-2" }),
                      "Order on WhatsApp"
                    ]
                  }
                )
              }
            )
          ] })
        ] })
      ] })
    }
  ) });
}
function ProductCardWithQuickView({
  product,
  index,
  onQuickView
}) {
  const hasDiscount = product.discountPercent > 0n;
  const finalPrice = getEffectivePrice(product);
  const imageUrl = product.images.length > 0 ? product.images[0].getDirectURL() : SAMPLE_PRODUCT_IMAGES[product.category] ?? "/assets/images/placeholder.svg";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "group relative bg-card rounded-xl overflow-hidden card-hover border border-border/60",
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-foreground/0 group-hover:bg-foreground/8 transition-smooth flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onQuickView(product),
              className: "bg-card/95 text-foreground text-xs font-semibold px-5 py-2 rounded-full shadow-elevated translate-y-2 group-hover:translate-y-0 transition-smooth hover:bg-primary hover:text-primary-foreground border border-border/60",
              "data-ocid": `product.quick_view_button.${index + 1}`,
              children: "Quick View"
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/products/$productId",
            params: { productId: product.id.toString() },
            className: "block p-4",
            "data-ocid": `product.detail_link.${index + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-snug mb-1 line-clamp-2 group-hover:text-primary transition-smooth", children: product.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold text-base", children: formatPrice(finalPrice) }),
                hasDiscount && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm line-through", children: formatPrice(product.basePrice) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                "Starting at ",
                formatPrice(finalPrice)
              ] })
            ]
          }
        )
      ]
    }
  );
}
function EmptyState({
  hasSearch,
  hasFilter,
  onReset
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-24 px-4 text-center animate-fade-in",
      "data-ocid": "products.empty_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            className: "w-24 h-24 mb-6 text-muted-foreground/30",
            fill: "none",
            viewBox: "0 0 96 96",
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "48", cy: "48", r: "40", stroke: "currentColor", strokeWidth: "2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: "M34 48c0-7.7 6.3-14 14-14s14 6.3 14 14",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "line",
                {
                  x1: "38",
                  y1: "62",
                  x2: "58",
                  y2: "62",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "40", cy: "40", r: "2", fill: "currentColor" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "56", cy: "40", r: "2", fill: "currentColor" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-foreground mb-2", children: "No products found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs mb-6", children: hasSearch ? "Try a different search term or clear the filters." : hasFilter ? "No products in this category yet. Browse all to see our full collection." : "Check back soon — new pieces are added regularly." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: onReset,
            className: "border-primary/40 text-primary hover:bg-primary/5 font-semibold transition-smooth",
            "data-ocid": "products.reset_filters_button",
            children: "View All Products"
          }
        )
      ]
    }
  );
}
function ProductsPage() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false });
  const urlCategory = search.category ?? "all";
  const [activeTab, setActiveTab] = reactExports.useState(
    FILTER_TABS.some((t) => t.value === urlCategory) ? urlCategory : "all"
  );
  const [sortBy, setSortBy] = reactExports.useState("newest");
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const [debouncedSearch, setDebouncedSearch] = reactExports.useState("");
  const [quickViewProduct, setQuickViewProduct] = reactExports.useState(
    null
  );
  const debounceTimer = reactExports.useRef(null);
  const { data: backendProducts, isLoading } = useProducts();
  const allProducts = reactExports.useMemo(
    () => backendProducts && backendProducts.length > 0 ? backendProducts : SAMPLE_PRODUCTS,
    [backendProducts]
  );
  const handleSearchChange = reactExports.useCallback((value) => {
    setSearchQuery(value);
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => setDebouncedSearch(value), 300);
  }, []);
  const handleTabChange = reactExports.useCallback(
    (tab) => {
      setActiveTab(tab);
      navigate({
        to: "/products",
        search: tab === "all" ? {} : { category: tab },
        replace: true
      });
    },
    [navigate]
  );
  reactExports.useEffect(() => {
    const valid = FILTER_TABS.some((t) => t.value === urlCategory) ? urlCategory : "all";
    setActiveTab(valid);
  }, [urlCategory]);
  const filteredProducts = reactExports.useMemo(() => {
    let list = allProducts.filter((p) => p.isActive);
    if (activeTab !== "all") {
      list = list.filter((p) => p.category === activeTab);
    }
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }
    if (sortBy === "price-asc") {
      list = [...list].sort(
        (a, b) => Number(getEffectivePrice(a) - getEffectivePrice(b))
      );
    } else if (sortBy === "price-desc") {
      list = [...list].sort(
        (a, b) => Number(getEffectivePrice(b) - getEffectivePrice(a))
      );
    } else {
      list = [...list].sort((a, b) => Number(b.createdAt - a.createdAt));
    }
    return list;
  }, [allProducts, activeTab, debouncedSearch, sortBy]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border/60 py-12 px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto animate-slide-up", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gold-accent-line mb-4 mx-auto block" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl md:text-5xl font-semibold text-foreground mb-3", children: "Our Collection" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base italic font-body", children: "Discover handcrafted resin art — each piece made with love" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 mb-8 animate-fade-in", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex gap-2 flex-wrap",
              role: "tablist",
              "aria-label": "Filter by category",
              "data-ocid": "products.category_filter",
              children: FILTER_TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": activeTab === tab.value,
                  onClick: () => handleTabChange(tab.value),
                  "data-ocid": `products.filter.${tab.value}`,
                  className: cn(
                    "px-5 py-2 rounded-full text-sm font-medium transition-smooth border",
                    activeTab === tab.value ? "bg-primary text-primary-foreground border-primary shadow-subtle" : "bg-card text-muted-foreground border-border/60 hover:border-primary/50 hover:text-primary"
                  ),
                  children: tab.label
                },
                tab.value
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 max-w-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: "Search products...",
                  value: searchQuery,
                  onChange: (e) => handleSearchChange(e.target.value),
                  className: "pl-9 bg-card border-border/60 focus:border-primary transition-smooth",
                  "data-ocid": "products.search_input"
                }
              ),
              searchQuery && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "aria-label": "Clear search",
                  onClick: () => {
                    setSearchQuery("");
                    setDebouncedSearch("");
                  },
                  className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: sortBy,
                onValueChange: (v) => setSortBy(v),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      className: "w-full sm:w-[200px] bg-card border-border/60 transition-smooth",
                      "data-ocid": "products.sort_select",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Sort by" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: SORT_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: opt.value, children: opt.label }, opt.value)) })
                ]
              }
            )
          ] }),
          !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "text-sm text-muted-foreground",
              "data-ocid": "products.result_count",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: filteredProducts.length }),
                " ",
                "product",
                filteredProducts.length !== 1 ? "s" : "",
                " found"
              ]
            }
          )
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6", children: [
          "sk1",
          "sk2",
          "sk3",
          "sk4",
          "sk5",
          "sk6",
          "sk7",
          "sk8"
        ].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCardSkeleton, {}, k)) }) : filteredProducts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            hasSearch: !!debouncedSearch,
            hasFilter: activeTab !== "all",
            onReset: () => {
              handleTabChange("all");
              setSearchQuery("");
              setDebouncedSearch("");
            }
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 animate-fade-in",
            "data-ocid": "products.list",
            children: filteredProducts.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              ProductCardWithQuickView,
              {
                product,
                index: i,
                onQuickView: setQuickViewProduct
              },
              product.id.toString()
            ))
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      QuickViewModal,
      {
        product: quickViewProduct,
        open: !!quickViewProduct,
        onClose: () => setQuickViewProduct(null)
      },
      (quickViewProduct == null ? void 0 : quickViewProduct.id.toString()) ?? "none"
    )
  ] });
}
export {
  ProductsPage as default
};
