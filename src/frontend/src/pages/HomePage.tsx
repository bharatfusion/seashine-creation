import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, getCategoryLabel } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Package,
  Paintbrush,
  ShieldCheck,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import Layout from "../components/Layout";
import ProductCard, { ProductCardSkeleton } from "../components/ProductCard";
import {
  useBanners,
  useFeaturedProducts,
  useHomepageContent,
} from "../hooks/useBackend";
import { SAMPLE_PRODUCTS, SAMPLE_PRODUCT_IMAGES } from "../types";

/* ─── Static data ────────────────────────────────────────────────────── */

const WHATSAPP_EXPLORE =
  "https://wa.me/919654939307?text=Hi%20Seashine%20Creation!%20I%20want%20to%20explore%20your%20products.";

const CATEGORIES = [
  {
    key: "keychain",
    image: "/assets/generated/product-keychain.dim_600x600.jpg",
    description: "Wearable art for your keys",
    startingAt: "₹299",
    count: "20+ designs",
  },
  {
    key: "nameplate",
    image: "/assets/generated/product-nameplate.dim_600x600.jpg",
    description: "Personalised home & office décor",
    startingAt: "₹799",
    count: "15+ designs",
  },
  {
    key: "photoframe",
    image: "/assets/generated/product-photoframe.dim_600x600.jpg",
    description: "Preserve memories in resin art",
    startingAt: "₹999",
    count: "12+ designs",
  },
] as const;

const WHY_ITEMS = [
  {
    icon: Heart,
    title: "Handmade with Love",
    desc: "Every piece is hand-poured and finished by our artisans. No two pieces are exactly alike.",
    accent: "primary",
  },
  {
    icon: Paintbrush,
    title: "Fully Customisable",
    desc: "Add your name, a photo, or a special message. We bring your vision to life in resin.",
    accent: "primary",
  },
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    desc: "We use professional-grade resins and archival pigments that won't yellow or fade.",
    accent: "accent",
  },
  {
    icon: Package,
    title: "Safe Delivery",
    desc: "Orders are bubble-wrapped and shipped in sturdy boxes so they arrive pristine.",
    accent: "primary",
  },
] as const;

const TESTIMONIALS = [
  {
    name: "Priya S.",
    location: "New Delhi",
    text: "The resin keychain is absolutely beautiful! Perfect gift for my sister's birthday. Packaging was stunning too.",
    stars: 5,
  },
  {
    name: "Rahul M.",
    location: "Mumbai",
    text: "Got a custom nameplate for my office. Stunning quality! The teal and gold colour combination is just perfect.",
    stars: 5,
  },
  {
    name: "Anita K.",
    location: "Bengaluru",
    text: "My photo frame turned out even better than I imagined! It's now the centrepiece of our living room.",
    stars: 5,
  },
];

const GALLERY_ITEMS = [
  { id: "g1", cat: "keychain" as const, tall: false },
  { id: "g2", cat: "nameplate" as const, tall: true },
  { id: "g3", cat: "photoframe" as const, tall: false },
  { id: "g4", cat: "photoframe" as const, tall: false },
  { id: "g5", cat: "keychain" as const, tall: true },
  { id: "g6", cat: "nameplate" as const, tall: false },
];

/* ─── Component ──────────────────────────────────────────────────────── */

function BannerCarousel({
  banners,
}: {
  banners: Array<{
    id: bigint;
    title: string;
    subtitle: string;
    imageId: import("../backend").ExternalBlob;
    linkUrl: string;
    isActive: boolean;
    order: bigint;
  }>;
}) {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + banners.length) % banners.length),
    [banners.length],
  );
  const next = useCallback(
    () => setCurrent((c) => (c + 1) % banners.length),
    [banners.length],
  );

  useEffect(() => {
    if (banners.length <= 1) return;
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next, banners.length]);

  const banner = banners[current];
  const imgUrl = banner.imageId.getDirectURL?.();

  return (
    <section
      className="relative min-h-[85vh] md:min-h-[90vh] flex items-center overflow-hidden"
      data-ocid="home.banner_carousel.section"
    >
      {/* Background image */}
      {imgUrl && (
        <img
          src={imgUrl}
          alt={banner.title}
          className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700"
        />
      )}
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-20 w-full">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.1] mb-4">
            {banner.title}
          </h1>
          {banner.subtitle && (
            <p
              className="font-display italic text-xl sm:text-2xl mb-8 leading-relaxed"
              style={{ color: "rgba(212,175,55,0.95)" }}
            >
              "{banner.subtitle}"
            </p>
          )}
          {banner.linkUrl && (
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90 font-semibold px-8 shadow-elevated"
              data-ocid="home.banner.cta.button"
            >
              <a href={banner.linkUrl}>
                Shop Now <ArrowRight size={17} className="ml-1.5" />
              </a>
            </Button>
          )}
        </motion.div>
      </div>

      {/* Arrows */}
      {banners.length > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous banner"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white/35 border border-white/30 flex items-center justify-center transition-smooth backdrop-blur-sm"
            data-ocid="home.banner.prev.button"
          >
            <ChevronLeft size={20} className="text-white" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next banner"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white/35 border border-white/30 flex items-center justify-center transition-smooth backdrop-blur-sm"
            data-ocid="home.banner.next.button"
          >
            <ChevronRight size={20} className="text-white" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {banners.map((b, i) => (
              <button
                key={`dot-${b.id.toString()}`}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Go to banner ${i + 1}`}
                className={cn(
                  "w-2 h-2 rounded-full transition-smooth",
                  i === current ? "bg-white scale-125" : "bg-white/40",
                )}
                data-ocid={`home.banner.dot.${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default function HomePage() {
  const { data: featuredProducts, isLoading: featuredLoading } =
    useFeaturedProducts();
  const { data: homepageContent } = useHomepageContent();
  const { data: banners } = useBanners();

  const activeBanners = (banners ?? []).filter((b) => b.isActive);
  const hasBanners = activeBanners.length > 0;

  const heroTitle = homepageContent?.heroTitle ?? "Seashine Creation";
  const heroSubtitle =
    homepageContent?.heroSubtitle ?? "Turning memories into art";

  const displayProducts =
    featuredProducts && featuredProducts.length > 0
      ? featuredProducts.slice(0, 4)
      : SAMPLE_PRODUCTS.slice(0, 3);

  return (
    <Layout>
      {/* ── Hero / Banners ────────────────────────────────────────── */}
      {hasBanners ? (
        <BannerCarousel banners={activeBanners} />
      ) : (
        <section
          className="relative min-h-[100vh] md:min-h-[100vh] flex items-center overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #155F5C 0%, #1D9A96 55%, #22B5AF 100%)",
          }}
          data-ocid="home.hero.section"
        >
          {/* Subtle dot pattern overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          {/* Photo overlay — faded on left */}
          <div className="absolute inset-0 z-0">
            <img
              src="/assets/generated/hero-resin-art.dim_1400x700.jpg"
              alt="Seashine Creation — handcrafted resin art"
              className="w-full h-full object-cover object-center opacity-15"
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
            {/* Left — text */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
            >
              <Badge className="mb-6 bg-white/15 text-white border-white/30 font-body font-medium px-3 py-1 text-xs tracking-widest uppercase">
                Handcrafted Resin Art · Made in India
              </Badge>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-5">
                {heroTitle}
              </h1>

              {/* Gold accent line */}
              <div
                className="mb-6 h-0.5 w-14"
                style={{ background: "#D4AF37" }}
              />

              <p
                className="text-lg sm:text-xl font-display italic text-white/90 leading-relaxed mb-10 max-w-md"
                style={{ color: "rgba(212,175,55,0.95)" }}
              >
                "{heroSubtitle}"
              </p>

              <p className="text-base text-white/75 font-body leading-relaxed mb-10 max-w-sm">
                Premium handcrafted resin keychains, nameplates, and photo
                frames — each piece made with love and purpose.
              </p>

              <div className="flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 font-semibold px-8 shadow-elevated transition-smooth"
                  data-ocid="home.hero.explore.button"
                >
                  <Link to="/products">
                    Explore Collection{" "}
                    <ArrowRight size={17} className="ml-1.5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/60 text-white bg-transparent hover:bg-white/10 font-semibold px-6 transition-smooth"
                  data-ocid="home.hero.whatsapp.button"
                >
                  <a
                    href={WHATSAPP_EXPLORE}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SiWhatsapp size={18} className="mr-2" />
                    Order on WhatsApp
                  </a>
                </Button>
              </div>

              {/* Trust strip */}
              <div className="mt-12 flex flex-wrap gap-6">
                {[
                  { label: "500+ Happy Customers" },
                  { label: "100% Handcrafted" },
                  { label: "Free Customisation" },
                ].map((t) => (
                  <div key={t.label} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/60 inline-block" />
                    <span className="text-white/70 text-sm font-body">
                      {t.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — hero image card */}
            <motion.div
              initial={{ opacity: 0, x: 48 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease: "easeOut" }}
              className="hidden lg:flex justify-end"
            >
              <div className="relative w-full max-w-lg">
                <div className="rounded-3xl overflow-hidden shadow-elevated border border-white/20">
                  <img
                    src="/assets/generated/hero-resin-art.dim_1400x700.jpg"
                    alt="Resin art collection"
                    className="w-full object-cover aspect-[4/3]"
                  />
                </div>
                {/* Floating product badges */}
                <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl px-5 py-3 shadow-elevated border border-border/20">
                  <p className="font-display text-sm font-semibold text-foreground">
                    500+ Happy Customers
                  </p>
                  <p className="text-xs text-muted-foreground">Across India</p>
                </div>
                <div
                  className="absolute -top-4 -right-4 rounded-xl px-4 py-2 shadow-elevated"
                  style={{ background: "#D4AF37" }}
                >
                  <p className="font-display text-xs font-bold text-foreground">
                    ✦ Premium Quality
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
            <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center pt-2">
              <div className="w-1 h-2.5 bg-white/60 rounded-full" />
            </div>
          </div>
        </section>
      )}

      {/* ── Categories ────────────────────────────────────────────── */}
      <section
        className="py-20 md:py-24 bg-muted/30"
        data-ocid="home.categories.section"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
              Shop by Category
            </h2>
            <div className="gold-accent-line mx-auto mb-5" />
            <p className="text-muted-foreground max-w-sm mx-auto">
              Find the perfect piece for every occasion
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-7">
            {CATEGORIES.map((cat, i) => (
              <motion.a
                key={cat.key}
                href={`/products?category=${cat.key}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.48, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl aspect-[3/4] card-hover border border-primary/20 bg-card"
                data-ocid={`home.category.item.${i + 1}`}
              >
                <img
                  src={cat.image}
                  alt={getCategoryLabel(cat.key)}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                />
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/15 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-xs tracking-widest uppercase text-white/65 font-body mb-1">
                    {cat.count}
                  </p>
                  <h3 className="font-display text-2xl font-bold mb-1.5 group-hover:text-accent transition-smooth">
                    {getCategoryLabel(cat.key)}
                  </h3>
                  <p className="text-sm text-white/75 mb-3 font-body">
                    {cat.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full font-body"
                      style={{ background: "#D4AF37", color: "#1a1a1a" }}
                    >
                      Starting at {cat.startingAt}
                    </span>
                    <span className="text-white/70 group-hover:text-white transition-smooth flex items-center gap-1 text-xs font-body">
                      Shop <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ──────────────────────────────────────── */}
      <section
        className="py-20 md:py-24 bg-background"
        data-ocid="home.featured.section"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
          >
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
                Featured Collection
              </h2>
              <div className="gold-accent-line" />
            </div>
            <Link
              to="/products"
              className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-smooth"
              data-ocid="home.featured.view_all.link"
            >
              View All Products <ArrowRight size={15} />
            </Link>
          </motion.div>

          <div
            className={cn(
              "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6",
              displayProducts.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
            )}
          >
            {featuredLoading
              ? (["k1", "k2", "k3"] as const).map((key) => (
                  <ProductCardSkeleton key={key} />
                ))
              : displayProducts.map((product, i) => (
                  <motion.div
                    key={product.id.toString()}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.42, delay: i * 0.1 }}
                  >
                    <ProductCard product={product} index={i} />
                  </motion.div>
                ))}
          </div>

          <div className="text-center mt-10 sm:hidden">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary/5 font-semibold"
            >
              <Link
                to="/products"
                data-ocid="home.featured.view_all_mobile.button"
              >
                View All Products
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ─────────────────────────────────────────── */}
      <section
        className="py-20 md:py-24 bg-muted/30"
        data-ocid="home.why_choose_us.section"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
              Why Seashine Creation?
            </h2>
            <div className="gold-accent-line mx-auto mb-5" />
            <p className="text-muted-foreground max-w-md mx-auto">
              Every piece we create is made with intention, quality materials,
              and genuine care.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_ITEMS.map((item, i) => {
              const Icon = item.icon;
              const isGold = item.accent === "accent";
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className={cn(
                    "rounded-2xl p-7 border text-center card-hover",
                    i % 2 === 0
                      ? "bg-card border-primary/20"
                      : "bg-primary/5 border-primary/15",
                  )}
                  data-ocid={`home.why_choose_us.item.${i + 1}`}
                >
                  <div
                    className={cn(
                      "inline-flex items-center justify-center w-14 h-14 rounded-full mb-5",
                      isGold ? "bg-accent/15" : "bg-primary/10",
                    )}
                  >
                    <Icon
                      size={24}
                      className={isGold ? "text-accent" : "text-primary"}
                    />
                  </div>
                  <h3 className="font-display font-bold text-foreground text-xl mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed font-body">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────────── */}
      <section
        className="py-20 md:py-24 bg-background"
        data-ocid="home.testimonials.section"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
              What Our Customers Say
            </h2>
            <div className="gold-accent-line mx-auto mb-5" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.42, delay: i * 0.1 }}
                className="bg-card rounded-2xl p-7 card-hover relative overflow-hidden"
                style={{ border: "1px solid rgba(212,175,55,0.25)" }}
                data-ocid={`home.testimonial.item.${i + 1}`}
              >
                {/* Gold accent top-left corner */}
                <div
                  className="absolute top-0 left-0 w-1 h-16 rounded-bl-none rounded-tl-lg"
                  style={{ background: "#D4AF37" }}
                />

                {/* Stars */}
                <div className="flex gap-0.5 mb-4 pl-2">
                  {Array.from({ length: t.stars }, (_, s) => (
                    <Star
                      key={`${t.name}-star-${s}`}
                      size={15}
                      className="fill-accent text-accent"
                    />
                  ))}
                </div>

                <p className="text-foreground text-sm leading-relaxed mb-5 italic pl-2 font-body">
                  "{t.text}"
                </p>

                <div className="pl-2 border-t border-border/40 pt-4">
                  <p className="font-display font-semibold text-foreground text-sm">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground font-body">
                    {t.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery ───────────────────────────────────────────────── */}
      <section
        className="py-20 md:py-24 bg-muted/30"
        data-ocid="home.gallery.section"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">
              Handcrafted with Love
            </h2>
            <div className="gold-accent-line mx-auto mb-5" />
            <p className="text-muted-foreground max-w-sm mx-auto">
              A glimpse into our world of resin art
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {GALLERY_ITEMS.map(({ id, cat }, i) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="group relative overflow-hidden rounded-2xl aspect-square img-zoom"
                data-ocid={`home.gallery.item.${i + 1}`}
              >
                <img
                  src={SAMPLE_PRODUCT_IMAGES[cat]}
                  alt={`Resin art — ${getCategoryLabel(cat)}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/60 transition-smooth flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <a
                    href="/products"
                    className="text-white font-display font-semibold text-sm tracking-wide flex items-center gap-1.5 translate-y-2 group-hover:translate-y-0 transition-smooth"
                  >
                    View Collection <ArrowRight size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────────── */}
      <section
        className="py-16 md:py-20 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #155F5C 0%, #1D9A96 100%)",
        }}
        data-ocid="home.cta_banner.section"
      >
        {/* Pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Ready to create your custom piece?
            </h2>
            <p className="text-white/75 mb-3 font-body text-lg">
              Every piece is unique — just like you.
            </p>
            <div
              className="h-0.5 w-12 mx-auto mb-10"
              style={{ background: "#D4AF37" }}
            />
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-white/92 font-semibold px-10 shadow-elevated transition-smooth"
                data-ocid="home.cta.whatsapp.button"
              >
                <a
                  href={WHATSAPP_EXPLORE}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SiWhatsapp size={18} className="mr-2" />
                  Order Now on WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/60 text-white bg-transparent hover:bg-white/10 font-semibold px-8 transition-smooth"
                data-ocid="home.cta.browse.button"
              >
                <Link to="/products">
                  Browse Collection <ArrowRight size={16} className="ml-1.5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
