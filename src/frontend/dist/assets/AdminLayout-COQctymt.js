import { l as useInternetIdentity, m as useRouterState, j as jsxRuntimeExports, L as Link, c as cn, O as Outlet } from "./index-DsaO0ubL.js";
import { B as Button } from "./button-xd3H9jtZ.js";
import { L as Layout } from "./Layout-BX-bgwin.js";
import { c as createLucideIcon, g as useIsAdmin } from "./useBackend-DvtH---2.js";
import { L as LayoutDashboard, B as BookOpen } from "./layout-dashboard-BIrTMDMH.js";
import { P as Package } from "./package-tbe6gWpJ.js";
import { S as ShoppingBag } from "./shopping-bag-DHr7fAWR.js";
import { I as Image } from "./image-D-LFKlJw.js";
import { S as Settings } from "./settings-hoIoBA4T.js";
import { U as Users } from "./users-GzLF_kgh.js";
import "./phone-DdWhWpwO.js";
import "./chevron-down-CKCd7yI7.js";
import "./x-BWQUqeSD.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode);
const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/homepage", label: "Homepage", icon: BookOpen },
  { href: "/admin/banners", label: "Banners", icon: Image },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/admins", label: "Admin Users", icon: Users }
];
function AdminLayout() {
  const { loginStatus, login, clear } = useInternetIdentity();
  const { data: isAdmin, isLoading } = useIsAdmin();
  const { location } = useRouterState();
  if (loginStatus !== "success") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { hideFooter: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[80vh] flex items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-sm", "data-ocid": "admin.login.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { size: 28, className: "text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Admin Panel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Sign in with Internet Identity to manage your store." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: () => login(),
          className: "bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8",
          "data-ocid": "admin.login.button",
          children: "Sign In"
        }
      )
    ] }) }) });
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { hideFooter: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[60vh] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Checking permissions…" }) }) });
  }
  if (!isAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[60vh] flex items-center justify-center px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Access Denied" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "You don't have admin permissions." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "link", className: "text-primary mt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Go Home" }) })
    ] }) }) });
  }
  function isActive(href, exact = false) {
    if (exact) return location.pathname === href;
    return location.pathname === href || href !== "/admin" && location.pathname.startsWith(href);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "w-56 shrink-0 bg-card border-r hidden md:flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5 border-b", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 14, className: "text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-primary text-lg", children: "Seashine Admin" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex-1 py-4 px-3 space-y-0.5 overflow-y-auto", children: NAV_ITEMS.map(({ href, label, icon: Icon, exact }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: href,
          className: cn(
            "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth",
            isActive(href, exact) ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
          ),
          "data-ocid": `admin.nav.${label.toLowerCase().replace(" ", "_")}.link`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 17 }),
            label
          ]
        },
        href
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 border-t", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => clear(),
          className: "flex items-center gap-2.5 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-muted-foreground hover:bg-destructive/5 hover:text-destructive transition-smooth",
          "data-ocid": "admin.logout.button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 17 }),
            "Sign Out"
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:hidden flex items-center gap-2 px-4 h-14 bg-card border-b overflow-x-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-primary shrink-0 mr-1", children: "Admin" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: NAV_ITEMS.map(({ href, label, icon: Icon, exact }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: href,
            className: cn(
              "p-2 rounded-md transition-smooth shrink-0",
              isActive(href, exact) ? "text-primary" : "text-muted-foreground"
            ),
            "aria-label": label,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18 })
          },
          href
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => clear(),
            className: "ml-auto p-2 text-muted-foreground hover:text-destructive transition-smooth shrink-0",
            "aria-label": "Sign out",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 18 })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 overflow-auto p-4 sm:p-6 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) })
    ] })
  ] });
}
export {
  AdminLayout as default
};
