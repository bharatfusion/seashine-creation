import { S as SAMPLE_PRODUCTS, j as jsxRuntimeExports, L as Link, g as getCategoryLabel, c as cn, a as SAMPLE_PRODUCT_IMAGES, r as reactExports } from "./index-DsaO0ubL.js";
import { B as Badge } from "./badge-DwkejIj-.js";
import { B as Button } from "./button-xd3H9jtZ.js";
import { L as Layout, S as SiWhatsapp, H as Heart } from "./Layout-BX-bgwin.js";
import { P as ProductCardSkeleton, a as ProductCard } from "./ProductCard-3E1m-KAL.js";
import { c as createLucideIcon, u as useFeaturedProducts, a as useHomepageContent, b as useBanners } from "./useBackend-DvtH---2.js";
import { m as motion } from "./proxy-B5pTzH3L.js";
import { P as Package } from "./package-tbe6gWpJ.js";
import { C as ChevronLeft, a as ChevronRight } from "./chevron-right-0GVeBAx0.js";
import "./phone-DdWhWpwO.js";
import "./chevron-down-CKCd7yI7.js";
import "./x-BWQUqeSD.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m14.622 17.897-10.68-2.913", key: "vj2p1u" }],
  [
    "path",
    {
      d: "M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z",
      key: "18tc5c"
    }
  ],
  [
    "path",
    {
      d: "M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15",
      key: "ytzfxy"
    }
  ]
];
const Paintbrush = createLucideIcon("paintbrush", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
const WHATSAPP_EXPLORE = "https://wa.me/919654939307?text=Hi%20Seashine%20Creation!%20I%20want%20to%20explore%20your%20products.";
const CATEGORIES = [
  {
    key: "keychain",
    image: "/assets/generated/product-keychain.dim_600x600.jpg",
    description: "Wearable art for your keys",
    startingAt: "₹299",
    count: "20+ designs"
  },
  {
    key: "nameplate",
    image: "/assets/generated/product-nameplate.dim_600x600.jpg",
    description: "Personalised home & office décor",
    startingAt: "₹799",
    count: "15+ designs"
  },
  {
    key: "photoframe",
    image: "/assets/generated/product-photoframe.dim_600x600.jpg",
    description: "Preserve memories in resin art",
    startingAt: "₹999",
    count: "12+ designs"
  }
];
const WHY_ITEMS = [
  {
    icon: Heart,
    title: "Handmade with Love",
    desc: "Every piece is hand-poured and finished by our artisans. No two pieces are exactly alike.",
    accent: "primary"
  },
  {
    icon: Paintbrush,
    title: "Fully Customisable",
    desc: "Add your name, a photo, or a special message. We bring your vision to life in resin.",
    accent: "primary"
  },
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    desc: "We use professional-grade resins and archival pigments that won't yellow or fade.",
    accent: "accent"
  },
  {
    icon: Package,
    title: "Safe Delivery",
    desc: "Orders are bubble-wrapped and shipped in sturdy boxes so they arrive pristine.",
    accent: "primary"
  }
];
const TESTIMONIALS = [
  {
    name: "Priya S.",
    location: "New Delhi",
    text: "The resin keychain is absolutely beautiful! Perfect gift for my sister's birthday. Packaging was stunning too.",
    stars: 5
  },
  {
    name: "Rahul M.",
    location: "Mumbai",
    text: "Got a custom nameplate for my office. Stunning quality! The teal and gold colour combination is just perfect.",
    stars: 5
  },
  {
    name: "Anita K.",
    location: "Bengaluru",
    text: "My photo frame turned out even better than I imagined! It's now the centrepiece of our living room.",
    stars: 5
  }
];
const GALLERY_ITEMS = [
  { id: "g1", cat: "keychain", tall: false },
  { id: "g2", cat: "nameplate", tall: true },
  { id: "g3", cat: "photoframe", tall: false },
  { id: "g4", cat: "photoframe", tall: false },
  { id: "g5", cat: "keychain", tall: true },
  { id: "g6", cat: "nameplate", tall: false }
];
function BannerCarousel({
  banners
}) {
  var _a, _b;
  const [current, setCurrent] = reactExports.useState(0);
  const prev = reactExports.useCallback(
    () => setCurrent((c) => (c - 1 + banners.length) % banners.length),
    [banners.length]
  );
  const next = reactExports.useCallback(
    () => setCurrent((c) => (c + 1) % banners.length),
    [banners.length]
  );
  reactExports.useEffect(() => {
    if (banners.length <= 1) return;
    const t = setInterval(next, 5e3);
    return () => clearInterval(t);
  }, [next, banners.length]);
  const banner = banners[current];
  const imgUrl = (_b = (_a = banner.imageId).getDirectURL) == null ? void 0 : _b.call(_a);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      className: "relative min-h-[85vh] md:min-h-[90vh] flex items-center overflow-hidden",
      "data-ocid": "home.banner_carousel.section",
      children: [
        imgUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: imgUrl,
            alt: banner.title,
            className: "absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-20 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 24 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            className: "max-w-2xl",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.1] mb-4", children: banner.title }),
              banner.subtitle && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  className: "font-display italic text-xl sm:text-2xl mb-8 leading-relaxed",
                  style: { color: "rgba(212,175,55,0.95)" },
                  children: [
                    '"',
                    banner.subtitle,
                    '"'
                  ]
                }
              ),
              banner.linkUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  asChild: true,
                  size: "lg",
                  className: "bg-white text-primary hover:bg-white/90 font-semibold px-8 shadow-elevated",
                  "data-ocid": "home.banner.cta.button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: banner.linkUrl, children: [
                    "Shop Now ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 17, className: "ml-1.5" })
                  ] })
                }
              )
            ]
          },
          current
        ) }),
        banners.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: prev,
              "aria-label": "Previous banner",
              className: "absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white/35 border border-white/30 flex items-center justify-center transition-smooth backdrop-blur-sm",
              "data-ocid": "home.banner.prev.button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 20, className: "text-white" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: next,
              "aria-label": "Next banner",
              className: "absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white/35 border border-white/30 flex items-center justify-center transition-smooth backdrop-blur-sm",
              "data-ocid": "home.banner.next.button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 20, className: "text-white" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2", children: banners.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setCurrent(i),
              "aria-label": `Go to banner ${i + 1}`,
              className: cn(
                "w-2 h-2 rounded-full transition-smooth",
                i === current ? "bg-white scale-125" : "bg-white/40"
              ),
              "data-ocid": `home.banner.dot.${i + 1}`
            },
            `dot-${b.id.toString()}`
          )) })
        ] })
      ]
    }
  );
}
function HomePage() {
  const { data: featuredProducts, isLoading: featuredLoading } = useFeaturedProducts();
  const { data: homepageContent } = useHomepageContent();
  const { data: banners } = useBanners();
  const activeBanners = (banners ?? []).filter((b) => b.isActive);
  const hasBanners = activeBanners.length > 0;
  const heroTitle = (homepageContent == null ? void 0 : homepageContent.heroTitle) ?? "Seashine Creation";
  const heroSubtitle = (homepageContent == null ? void 0 : homepageContent.heroSubtitle) ?? "Turning memories into art";
  const displayProducts = featuredProducts && featuredProducts.length > 0 ? featuredProducts.slice(0, 4) : SAMPLE_PRODUCTS.slice(0, 3);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    hasBanners ? /* @__PURE__ */ jsxRuntimeExports.jsx(BannerCarousel, { banners: activeBanners }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-[100vh] md:min-h-[100vh] flex items-center overflow-hidden",
        style: {
          background: "linear-gradient(135deg, #155F5C 0%, #1D9A96 55%, #22B5AF 100%)"
        },
        "data-ocid": "home.hero.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-10",
              style: {
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
                backgroundSize: "32px 32px"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 z-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/generated/hero-resin-art.dim_1400x700.jpg",
              alt: "Seashine Creation — handcrafted resin art",
              className: "w-full h-full object-cover object-center opacity-15"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 36 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.75, ease: "easeOut" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-6 bg-white/15 text-white border-white/30 font-body font-medium px-3 py-1 text-xs tracking-widest uppercase", children: "Handcrafted Resin Art · Made in India" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-5", children: heroTitle }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "mb-6 h-0.5 w-14",
                      style: { background: "#D4AF37" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: "text-lg sm:text-xl font-display italic text-white/90 leading-relaxed mb-10 max-w-md",
                      style: { color: "rgba(212,175,55,0.95)" },
                      children: [
                        '"',
                        heroSubtitle,
                        '"'
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base text-white/75 font-body leading-relaxed mb-10 max-w-sm", children: "Premium handcrafted resin keychains, nameplates, and photo frames — each piece made with love and purpose." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        asChild: true,
                        size: "lg",
                        className: "bg-white text-primary hover:bg-white/90 font-semibold px-8 shadow-elevated transition-smooth",
                        "data-ocid": "home.hero.explore.button",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/products", children: [
                          "Explore Collection",
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 17, className: "ml-1.5" })
                        ] })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        asChild: true,
                        variant: "outline",
                        size: "lg",
                        className: "border-white/60 text-white bg-transparent hover:bg-white/10 font-semibold px-6 transition-smooth",
                        "data-ocid": "home.hero.whatsapp.button",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "a",
                          {
                            href: WHATSAPP_EXPLORE,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(SiWhatsapp, { size: 18, className: "mr-2" }),
                              "Order on WhatsApp"
                            ]
                          }
                        )
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 flex flex-wrap gap-6", children: [
                    { label: "500+ Happy Customers" },
                    { label: "100% Handcrafted" },
                    { label: "Free Customisation" }
                  ].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-white/60 inline-block" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/70 text-sm font-body", children: t.label })
                  ] }, t.label)) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, x: 48 },
                animate: { opacity: 1, x: 0 },
                transition: { duration: 0.85, delay: 0.2, ease: "easeOut" },
                className: "hidden lg:flex justify-end",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full max-w-lg", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-3xl overflow-hidden shadow-elevated border border-white/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: "/assets/generated/hero-resin-art.dim_1400x700.jpg",
                      alt: "Resin art collection",
                      className: "w-full object-cover aspect-[4/3]"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -bottom-5 -left-5 bg-white rounded-2xl px-5 py-3 shadow-elevated border border-border/20", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm font-semibold text-foreground", children: "500+ Happy Customers" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Across India" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute -top-4 -right-4 rounded-xl px-4 py-2 shadow-elevated",
                      style: { background: "#D4AF37" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xs font-bold text-foreground", children: "✦ Premium Quality" })
                    }
                  )
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1 h-2.5 bg-white/60 rounded-full" }) }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 md:py-24 bg-muted/30",
        "data-ocid": "home.categories.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 sm:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              className: "text-center mb-14",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl md:text-5xl font-bold text-foreground mb-3", children: "Shop by Category" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gold-accent-line mx-auto mb-5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-sm mx-auto", children: "Find the perfect piece for every occasion" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-7", children: CATEGORIES.map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.a,
            {
              href: `/products?category=${cat.key}`,
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.48, delay: i * 0.1 },
              className: "group relative overflow-hidden rounded-2xl aspect-[3/4] card-hover border border-primary/20 bg-card",
              "data-ocid": `home.category.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: cat.image,
                    alt: getCategoryLabel(cat.key),
                    className: "w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/15 to-transparent" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-6 text-white", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-widest uppercase text-white/65 font-body mb-1", children: cat.count }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl font-bold mb-1.5 group-hover:text-accent transition-smooth", children: getCategoryLabel(cat.key) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/75 mb-3 font-body", children: cat.description }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "text-xs font-semibold px-3 py-1 rounded-full font-body",
                        style: { background: "#D4AF37", color: "#1a1a1a" },
                        children: [
                          "Starting at ",
                          cat.startingAt
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white/70 group-hover:text-white transition-smooth flex items-center gap-1 text-xs font-body", children: [
                      "Shop ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 13 })
                    ] })
                  ] })
                ] })
              ]
            },
            cat.key
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 md:py-24 bg-background",
        "data-ocid": "home.featured.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 sm:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl md:text-5xl font-bold text-foreground mb-3", children: "Featured Collection" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gold-accent-line" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: "/products",
                    className: "hidden sm:flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-smooth",
                    "data-ocid": "home.featured.view_all.link",
                    children: [
                      "View All Products ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 15 })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6",
                displayProducts.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
              ),
              children: featuredLoading ? ["k1", "k2", "k3"].map((key) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCardSkeleton, {}, key)) : displayProducts.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, y: 24 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.42, delay: i * 0.1 },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i })
                },
                product.id.toString()
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-10 sm:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              variant: "outline",
              size: "lg",
              className: "border-primary text-primary hover:bg-primary/5 font-semibold",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/products",
                  "data-ocid": "home.featured.view_all_mobile.button",
                  children: "View All Products"
                }
              )
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 md:py-24 bg-muted/30",
        "data-ocid": "home.why_choose_us.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 sm:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              className: "text-center mb-14",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl md:text-5xl font-bold text-foreground mb-3", children: "Why Seashine Creation?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gold-accent-line mx-auto mb-5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-md mx-auto", children: "Every piece we create is made with intention, quality materials, and genuine care." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: WHY_ITEMS.map((item, i) => {
            const Icon = item.icon;
            const isGold = item.accent === "accent";
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 28 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { duration: 0.45, delay: i * 0.1 },
                className: cn(
                  "rounded-2xl p-7 border text-center card-hover",
                  i % 2 === 0 ? "bg-card border-primary/20" : "bg-primary/5 border-primary/15"
                ),
                "data-ocid": `home.why_choose_us.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: cn(
                        "inline-flex items-center justify-center w-14 h-14 rounded-full mb-5",
                        isGold ? "bg-accent/15" : "bg-primary/10"
                      ),
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Icon,
                        {
                          size: 24,
                          className: isGold ? "text-accent" : "text-primary"
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-xl mb-3", children: item.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed font-body", children: item.desc })
                ]
              },
              item.title
            );
          }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 md:py-24 bg-background",
        "data-ocid": "home.testimonials.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 sm:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              className: "text-center mb-14",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl md:text-5xl font-bold text-foreground mb-3", children: "What Our Customers Say" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gold-accent-line mx-auto mb-5" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: TESTIMONIALS.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.42, delay: i * 0.1 },
              className: "bg-card rounded-2xl p-7 card-hover relative overflow-hidden",
              style: { border: "1px solid rgba(212,175,55,0.25)" },
              "data-ocid": `home.testimonial.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute top-0 left-0 w-1 h-16 rounded-bl-none rounded-tl-lg",
                    style: { background: "#D4AF37" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5 mb-4 pl-2", children: Array.from({ length: t.stars }, (_, s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    size: 15,
                    className: "fill-accent text-accent"
                  },
                  `${t.name}-star-${s}`
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground text-sm leading-relaxed mb-5 italic pl-2 font-body", children: [
                  '"',
                  t.text,
                  '"'
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pl-2 border-t border-border/40 pt-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm", children: t.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: t.location })
                ] })
              ]
            },
            t.name
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 md:py-24 bg-muted/30",
        "data-ocid": "home.gallery.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-5 sm:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl md:text-5xl font-bold text-foreground mb-3", children: "Handcrafted with Love" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gold-accent-line mx-auto mb-5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-sm mx-auto", children: "A glimpse into our world of resin art" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4", children: GALLERY_ITEMS.map(({ id, cat }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, scale: 0.97 },
              whileInView: { opacity: 1, scale: 1 },
              viewport: { once: true },
              transition: { duration: 0.4, delay: i * 0.07 },
              className: "group relative overflow-hidden rounded-2xl aspect-square img-zoom",
              "data-ocid": `home.gallery.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: SAMPLE_PRODUCT_IMAGES[cat],
                    alt: `Resin art — ${getCategoryLabel(cat)}`,
                    className: "w-full h-full object-cover",
                    loading: "lazy"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-primary/0 group-hover:bg-primary/60 transition-smooth flex items-center justify-center opacity-0 group-hover:opacity-100", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "/products",
                    className: "text-white font-display font-semibold text-sm tracking-wide flex items-center gap-1.5 translate-y-2 group-hover:translate-y-0 transition-smooth",
                    children: [
                      "View Collection ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
                    ]
                  }
                ) })
              ]
            },
            id
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "py-16 md:py-20 relative overflow-hidden",
        style: {
          background: "linear-gradient(135deg, #155F5C 0%, #1D9A96 100%)"
        },
        "data-ocid": "home.cta_banner.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 opacity-10",
              style: {
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "24px 24px"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.55 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4", children: "Ready to create your custom piece?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/75 mb-3 font-body text-lg", children: "Every piece is unique — just like you." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-0.5 w-12 mx-auto mb-10",
                    style: { background: "#D4AF37" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      asChild: true,
                      size: "lg",
                      className: "bg-white text-primary hover:bg-white/92 font-semibold px-10 shadow-elevated transition-smooth",
                      "data-ocid": "home.cta.whatsapp.button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "a",
                        {
                          href: WHATSAPP_EXPLORE,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(SiWhatsapp, { size: 18, className: "mr-2" }),
                            "Order Now on WhatsApp"
                          ]
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      asChild: true,
                      variant: "outline",
                      size: "lg",
                      className: "border-white/60 text-white bg-transparent hover:bg-white/10 font-semibold px-8 transition-smooth",
                      "data-ocid": "home.cta.browse.button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/products", children: [
                        "Browse Collection ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16, className: "ml-1.5" })
                      ] })
                    }
                  )
                ] })
              ]
            }
          ) })
        ]
      }
    )
  ] });
}
export {
  HomePage as default
};
