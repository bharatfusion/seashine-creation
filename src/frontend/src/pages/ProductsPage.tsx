import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { MessageCircle, Search, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Layout from "../components/Layout";
import { ProductCardSkeleton } from "../components/ProductCard";
import { useProducts } from "../hooks/useBackend";
import { buildWhatsAppUrl, discountedPrice, formatPrice } from "../lib/utils";
import {
  CATEGORY_LABELS,
  SAMPLE_PRODUCTS,
  SAMPLE_PRODUCT_IMAGES,
} from "../types";
import type { Category, Product } from "../types";

/* ── Types ────────────────────────────────────────────────── */

type SortOption = "newest" | "price-asc" | "price-desc";
type FilterTab = "all" | Category;

const FILTER_TABS: { value: FilterTab; label: string }[] = [
  { value: "all", label: "All" },
  { value: "keychain", label: "Keychains" },
  { value: "nameplate", label: "Nameplates" },
  { value: "photoframe", label: "Photo Frames" },
];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest First" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

function getEffectivePrice(p: Product): bigint {
  return p.discountPercent > 0n
    ? discountedPrice(p.basePrice, p.discountPercent)
    : p.basePrice;
}

/* ── Quick View Modal ─────────────────────────────────────── */

function QuickViewModal({
  product,
  open,
  onClose,
}: {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}) {
  const [imgIdx, setImgIdx] = useState(0);

  if (!product) return null;

  const hasDiscount = product.discountPercent > 0n;
  const finalPrice = getEffectivePrice(product);
  const images =
    product.images.length > 0
      ? product.images.map((img) => img.getDirectURL())
      : [
          SAMPLE_PRODUCT_IMAGES[product.category] ??
            "/assets/images/placeholder.svg",
        ];
  const whatsappUrl = buildWhatsAppUrl(product.name, {});

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-2xl p-0 overflow-hidden rounded-2xl bg-card"
        data-ocid="quickview.dialog"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2">
          {/* Product image */}
          <div className="relative bg-muted aspect-square sm:aspect-auto sm:h-full min-h-[240px]">
            <img
              src={images[imgIdx]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {hasDiscount && (
              <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-2 py-0.5">
                {Number(product.discountPercent)}% OFF
              </Badge>
            )}
            {images.length > 1 && (
              <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 px-4">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`View image ${i + 1}`}
                    onClick={() => setImgIdx(i)}
                    className={cn(
                      "w-8 h-8 rounded-md overflow-hidden border-2 transition-smooth",
                      i === imgIdx
                        ? "border-primary"
                        : "border-transparent opacity-60 hover:opacity-100",
                    )}
                  >
                    <img
                      src={src}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info panel */}
          <div className="p-6 flex flex-col">
            <DialogHeader>
              <div className="flex items-start justify-between gap-2">
                <DialogTitle className="font-display text-xl leading-snug text-foreground">
                  {product.name}
                </DialogTitle>
                <button
                  type="button"
                  aria-label="Close quick view"
                  onClick={onClose}
                  className="text-muted-foreground hover:text-foreground transition-smooth mt-0.5 shrink-0"
                  data-ocid="quickview.close_button"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </DialogHeader>

            <div className="flex items-center gap-3 mt-3">
              <span className="text-primary font-semibold text-xl">
                {formatPrice(finalPrice)}
              </span>
              {hasDiscount && (
                <span className="text-muted-foreground text-sm line-through">
                  {formatPrice(product.basePrice)}
                </span>
              )}
            </div>

            <Badge
              variant="outline"
              className="mt-2 w-fit text-xs border-primary/30 text-primary"
            >
              {CATEGORY_LABELS[product.category]}
            </Badge>

            <p className="text-muted-foreground text-sm mt-4 leading-relaxed line-clamp-4">
              {product.description}
            </p>

            <div className="flex flex-col gap-3 mt-auto pt-6">
              <Link
                to="/products/$productId"
                params={{ productId: product.id.toString() }}
                onClick={onClose}
                data-ocid="quickview.view_details_button"
              >
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth font-semibold">
                  View Full Details
                </Button>
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="quickview.whatsapp_button"
              >
                <Button
                  variant="outline"
                  className="w-full border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10 font-semibold transition-smooth"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Order on WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ── Product Card with Quick View ─────────────────────────── */

function ProductCardWithQuickView({
  product,
  index,
  onQuickView,
}: {
  product: Product;
  index: number;
  onQuickView: (p: Product) => void;
}) {
  const hasDiscount = product.discountPercent > 0n;
  const finalPrice = getEffectivePrice(product);
  const imageUrl =
    product.images.length > 0
      ? product.images[0].getDirectURL()
      : (SAMPLE_PRODUCT_IMAGES[product.category] ??
        "/assets/images/placeholder.svg");

  return (
    <div
      className="group relative bg-card rounded-xl overflow-hidden card-hover border border-border/60"
      data-ocid={`product.item.${index + 1}`}
    >
      {/* Image + hover overlay */}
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
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/8 transition-smooth flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="bg-card/95 text-foreground text-xs font-semibold px-5 py-2 rounded-full shadow-elevated translate-y-2 group-hover:translate-y-0 transition-smooth hover:bg-primary hover:text-primary-foreground border border-border/60"
            data-ocid={`product.quick_view_button.${index + 1}`}
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Text info */}
      <Link
        to="/products/$productId"
        params={{ productId: product.id.toString() }}
        className="block p-4"
        data-ocid={`product.detail_link.${index + 1}`}
      >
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
        <p className="text-xs text-muted-foreground mt-0.5">
          Starting at {formatPrice(finalPrice)}
        </p>
      </Link>
    </div>
  );
}

/* ── Empty State ─────────────────────────────────────────── */

function EmptyState({
  hasSearch,
  hasFilter,
  onReset,
}: {
  hasSearch: boolean;
  hasFilter: boolean;
  onReset: () => void;
}) {
  return (
    <div
      className="flex flex-col items-center justify-center py-24 px-4 text-center animate-fade-in"
      data-ocid="products.empty_state"
    >
      <svg
        className="w-24 h-24 mb-6 text-muted-foreground/30"
        fill="none"
        viewBox="0 0 96 96"
        aria-hidden="true"
      >
        <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="2" />
        <path
          d="M34 48c0-7.7 6.3-14 14-14s14 6.3 14 14"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="38"
          y1="62"
          x2="58"
          y2="62"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="40" cy="40" r="2" fill="currentColor" />
        <circle cx="56" cy="40" r="2" fill="currentColor" />
      </svg>
      <h3 className="font-display text-xl font-semibold text-foreground mb-2">
        No products found
      </h3>
      <p className="text-muted-foreground text-sm max-w-xs mb-6">
        {hasSearch
          ? "Try a different search term or clear the filters."
          : hasFilter
            ? "No products in this category yet. Browse all to see our full collection."
            : "Check back soon — new pieces are added regularly."}
      </p>
      <Button
        variant="outline"
        onClick={onReset}
        className="border-primary/40 text-primary hover:bg-primary/5 font-semibold transition-smooth"
        data-ocid="products.reset_filters_button"
      >
        View All Products
      </Button>
    </div>
  );
}

/* ── Products Page ────────────────────────────────────────── */

export default function ProductsPage() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as { category?: string };
  const urlCategory = (search.category ?? "all") as FilterTab;

  const [activeTab, setActiveTab] = useState<FilterTab>(
    FILTER_TABS.some((t) => t.value === urlCategory) ? urlCategory : "all",
  );
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null,
  );
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { data: backendProducts, isLoading } = useProducts();
  const allProducts = useMemo(
    () =>
      backendProducts && backendProducts.length > 0
        ? backendProducts
        : SAMPLE_PRODUCTS,
    [backendProducts],
  );

  // Debounced search
  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => setDebouncedSearch(value), 300);
  }, []);

  // Tab change + URL sync
  const handleTabChange = useCallback(
    (tab: FilterTab) => {
      setActiveTab(tab);
      navigate({
        to: "/products",
        search: tab === "all" ? {} : { category: tab },
        replace: true,
      });
    },
    [navigate],
  );

  // Sync from URL
  useEffect(() => {
    const valid = FILTER_TABS.some((t) => t.value === urlCategory)
      ? urlCategory
      : "all";
    setActiveTab(valid);
  }, [urlCategory]);

  // Filtered + sorted products
  const filteredProducts = useMemo(() => {
    let list = allProducts.filter((p) => p.isActive);

    if (activeTab !== "all") {
      list = list.filter((p) => p.category === activeTab);
    }

    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      );
    }

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) =>
        Number(getEffectivePrice(a) - getEffectivePrice(b)),
      );
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) =>
        Number(getEffectivePrice(b) - getEffectivePrice(a)),
      );
    } else {
      list = [...list].sort((a, b) => Number(b.createdAt - a.createdAt));
    }

    return list;
  }, [allProducts, activeTab, debouncedSearch, sortBy]);

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Page header */}
        <div className="bg-card border-b border-border/60 py-12 px-4 text-center">
          <div className="max-w-2xl mx-auto animate-slide-up">
            <span className="gold-accent-line mb-4 mx-auto block" />
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-3">
              Our Collection
            </h1>
            <p className="text-muted-foreground text-base italic font-body">
              Discover handcrafted resin art — each piece made with love
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Filter + search controls */}
          <div className="flex flex-col gap-4 mb-8 animate-fade-in">
            {/* Category tabs */}
            <div
              className="flex gap-2 flex-wrap"
              role="tablist"
              aria-label="Filter by category"
              data-ocid="products.category_filter"
            >
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.value}
                  onClick={() => handleTabChange(tab.value)}
                  data-ocid={`products.filter.${tab.value}`}
                  className={cn(
                    "px-5 py-2 rounded-full text-sm font-medium transition-smooth border",
                    activeTab === tab.value
                      ? "bg-primary text-primary-foreground border-primary shadow-subtle"
                      : "bg-card text-muted-foreground border-border/60 hover:border-primary/50 hover:text-primary",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search + sort */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-9 bg-card border-border/60 focus:border-primary transition-smooth"
                  data-ocid="products.search_input"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setSearchQuery("");
                      setDebouncedSearch("");
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <Select
                value={sortBy}
                onValueChange={(v) => setSortBy(v as SortOption)}
              >
                <SelectTrigger
                  className="w-full sm:w-[200px] bg-card border-border/60 transition-smooth"
                  data-ocid="products.sort_select"
                >
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Result count */}
            {!isLoading && (
              <p
                className="text-sm text-muted-foreground"
                data-ocid="products.result_count"
              >
                <span className="font-semibold text-foreground">
                  {filteredProducts.length}
                </span>{" "}
                product{filteredProducts.length !== 1 ? "s" : ""} found
              </p>
            )}
          </div>

          {/* Product grid */}
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {(
                [
                  "sk1",
                  "sk2",
                  "sk3",
                  "sk4",
                  "sk5",
                  "sk6",
                  "sk7",
                  "sk8",
                ] as const
              ).map((k) => (
                <ProductCardSkeleton key={k} />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <EmptyState
              hasSearch={!!debouncedSearch}
              hasFilter={activeTab !== "all"}
              onReset={() => {
                handleTabChange("all");
                setSearchQuery("");
                setDebouncedSearch("");
              }}
            />
          ) : (
            <div
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 animate-fade-in"
              data-ocid="products.list"
            >
              {filteredProducts.map((product, i) => (
                <ProductCardWithQuickView
                  key={product.id.toString()}
                  product={product}
                  index={i}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        key={quickViewProduct?.id.toString() ?? "none"}
        product={quickViewProduct}
        open={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </Layout>
  );
}
