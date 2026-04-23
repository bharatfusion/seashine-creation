import { l as useInternetIdentity, j as jsxRuntimeExports, i as Skeleton, L as Link } from "./index-DsaO0ubL.js";
import { B as Badge } from "./badge-DwkejIj-.js";
import { c as createLucideIcon, d as useProducts, i as useOrders, j as useAllBanners } from "./useBackend-DvtH---2.js";
import { L as LayoutDashboard, B as BookOpen } from "./layout-dashboard-BIrTMDMH.js";
import { P as Package } from "./package-tbe6gWpJ.js";
import { S as ShoppingBag } from "./shopping-bag-DHr7fAWR.js";
import { I as Image } from "./image-D-LFKlJw.js";
import { S as Settings } from "./settings-hoIoBA4T.js";
import { U as Users } from "./users-GzLF_kgh.js";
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
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode);
const QUICK_LINKS = [
  {
    href: "/admin/products",
    label: "Products",
    desc: "Add, edit, or delete products",
    icon: Package,
    color: "bg-primary/10 text-primary",
    ocid: "admin.dashboard.products.link"
  },
  {
    href: "/admin/orders",
    label: "Orders",
    desc: "View and manage customer orders",
    icon: ShoppingBag,
    color: "bg-accent/20 text-foreground",
    ocid: "admin.dashboard.orders.link"
  },
  {
    href: "/admin/homepage",
    label: "Homepage",
    desc: "Edit hero text and featured products",
    icon: BookOpen,
    color: "bg-primary/10 text-primary",
    ocid: "admin.dashboard.homepage.link"
  },
  {
    href: "/admin/banners",
    label: "Banners",
    desc: "Manage promotional banners",
    icon: Image,
    color: "bg-accent/20 text-foreground",
    ocid: "admin.dashboard.banners.link"
  },
  {
    href: "/admin/settings",
    label: "Settings",
    desc: "Brand info, contact details, social links",
    icon: Settings,
    color: "bg-primary/10 text-primary",
    ocid: "admin.dashboard.settings.link"
  },
  {
    href: "/admin/admins",
    label: "Admin Users",
    desc: "Control who can access this panel",
    icon: Users,
    color: "bg-accent/20 text-foreground",
    ocid: "admin.dashboard.admins.link"
  }
];
const GETTING_STARTED = [
  {
    step: "1",
    title: "Add your products",
    desc: 'Go to Products → click "Add Product". Fill in the name, price, description, and upload photos.'
  },
  {
    step: "2",
    title: "Set up your homepage",
    desc: "Go to Homepage to update the hero title, tagline, and choose which products appear as Featured."
  },
  {
    step: "3",
    title: "Add promotional banners",
    desc: "Go to Banners to upload eye-catching images that appear at the top of your store."
  },
  {
    step: "4",
    title: "Update your brand details",
    desc: "Go to Settings to add your phone number, WhatsApp, Instagram, and contact address."
  }
];
function AdminDashboardPage() {
  const { data: products, isLoading: loadingProducts } = useProducts();
  const { data: orders, isLoading: loadingOrders } = useOrders();
  const { data: banners, isLoading: loadingBanners } = useAllBanners();
  const { identity } = useInternetIdentity();
  const totalProducts = (products == null ? void 0 : products.length) ?? 0;
  const totalOrders = (orders == null ? void 0 : orders.length) ?? 0;
  const activeBanners = (banners == null ? void 0 : banners.filter((b) => b.isActive).length) ?? 0;
  const pendingOrders = (orders == null ? void 0 : orders.filter((o) => o.orderStatus === "pending").length) ?? 0;
  const isLoading = loadingProducts || loadingOrders || loadingBanners;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { size: 20, className: "text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Dashboard" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Welcome back! Here's an overview of your Seashine Creation store." }),
      identity && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1 font-mono bg-muted/60 inline-block px-2 py-0.5 rounded", children: [
        identity.getPrincipal().toText().slice(0, 30),
        "…"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8", children: [
      {
        label: "Products",
        value: totalProducts,
        loading: loadingProducts,
        ocid: "admin.dashboard.stat.products"
      },
      {
        label: "Total Orders",
        value: totalOrders,
        loading: loadingOrders,
        ocid: "admin.dashboard.stat.orders"
      },
      {
        label: "Pending Orders",
        value: pendingOrders,
        loading: loadingOrders,
        ocid: "admin.dashboard.stat.pending"
      },
      {
        label: "Active Banners",
        value: activeBanners,
        loading: loadingBanners,
        ocid: "admin.dashboard.stat.banners"
      }
    ].map(({ label, value, loading, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border/60 rounded-xl p-4",
        "data-ocid": ocid,
        children: [
          loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-12 mb-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground font-display", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: label })
        ]
      },
      label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground mb-3", children: "Quick Access" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3", children: QUICK_LINKS.map(({ href, label, desc, icon: Icon, color, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: href,
          className: "bg-card border border-border/60 rounded-xl p-4 flex items-start gap-3 hover:border-primary/40 hover:shadow-md transition-all duration-200 group",
          "data-ocid": ocid,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${color}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground group-hover:text-primary transition-colors", children: label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-relaxed", children: desc })
            ] })
          ]
        },
        href
      )) })
    ] }),
    !isLoading && totalProducts === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-primary/5 border border-primary/20 rounded-xl p-5 mb-8",
        "data-ocid": "admin.dashboard.getting_started.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 18, className: "text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Getting Started" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/10 text-primary border-0 text-xs", children: "New" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: "Your store is set up! Here are 4 things to do to get started:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: GETTING_STARTED.map(({ step, title, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 text-xs font-bold", children: step }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: desc })
            ] })
          ] }, step)) })
        ]
      }
    ),
    orders && orders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Recent Orders" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/admin/orders",
            className: "text-xs text-primary hover:underline",
            "data-ocid": "admin.dashboard.orders.link",
            children: "View all →"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border/60 rounded-xl overflow-hidden", children: orders.slice(0, 5).map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-between px-4 py-3 border-b border-border/60 last:border-0",
          "data-ocid": `admin.dashboard.order.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: order.customerName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: order.productName })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0 ml-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-primary", children: [
                "₹",
                (Number(order.totalPrice) / 100).toFixed(0)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  className: `text-xs border-0 ${order.orderStatus === "pending" ? "bg-accent/20 text-foreground" : order.orderStatus === "delivered" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`,
                  children: order.orderStatus
                }
              )
            ] })
          ]
        },
        order.id.toString()
      )) })
    ] })
  ] });
}
export {
  AdminDashboardPage as default
};
