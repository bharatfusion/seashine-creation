import { r as reactExports, f as formatPrice, e as buildWhatsAppUrl, j as jsxRuntimeExports, L as Link } from "./index-DsaO0ubL.js";
import { B as Button } from "./button-xd3H9jtZ.js";
import { L as Layout, S as SiWhatsapp } from "./Layout-BX-bgwin.js";
import { m as motion } from "./proxy-B5pTzH3L.js";
import { c as createLucideIcon } from "./useBackend-DvtH---2.js";
import { P as Package } from "./package-tbe6gWpJ.js";
import { S as ShoppingBag } from "./shopping-bag-DHr7fAWR.js";
import "./phone-DdWhWpwO.js";
import "./chevron-down-CKCd7yI7.js";
import "./x-BWQUqeSD.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode);
function parseLastOrder() {
  try {
    const raw = sessionStorage.getItem("lastOrder");
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
function OrderConfirmationPage() {
  const [order, setOrder] = reactExports.useState(null);
  reactExports.useEffect(() => {
    const data = parseLastOrder();
    setOrder(data);
    sessionStorage.removeItem("lastOrder");
  }, []);
  const productName = (order == null ? void 0 : order.productName) ?? "your order";
  const price = (order == null ? void 0 : order.price) ? formatPrice(BigInt(order.price)) : null;
  const customerName = order == null ? void 0 : order.customerName;
  const orderId = order == null ? void 0 : order.orderId;
  const whatsappUrl = buildWhatsAppUrl(productName, {
    name: customerName ?? ""
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "min-h-[80vh] flex items-center justify-center px-4 py-16 bg-muted/20",
      "data-ocid": "order_confirmation.page",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.95, y: 16 },
          animate: { opacity: 1, scale: 1, y: 0 },
          transition: { duration: 0.5, ease: "easeOut" },
          className: "w-full max-w-md",
          "data-ocid": "order_confirmation.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-3xl border border-border shadow-elevated overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary px-6 pt-10 pb-8 text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { scale: 0 },
                    animate: { scale: 1 },
                    transition: { delay: 0.2, type: "spring", stiffness: 200 },
                    className: "inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary-foreground/20 mb-4",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 40, className: "text-primary-foreground" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl sm:text-3xl font-bold text-primary-foreground mb-2", children: "Order Placed Successfully!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-sm", children: "Thank you for choosing Seashine Creation" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-xl p-4 space-y-3 border border-border/60", children: [
                  orderId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground flex items-center gap-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { size: 14 }),
                      "Order Number"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-semibold text-foreground text-xs bg-muted px-2 py-0.5 rounded", children: [
                      "#",
                      orderId.toString().slice(-8).toUpperCase()
                    ] })
                  ] }),
                  customerName && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Customer" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: customerName })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Product" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground max-w-[200px] text-right truncate", children: productName })
                  ] }),
                  price && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm border-t border-border pt-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-medium", children: "Total Paid" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-primary text-base", children: price })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/5 rounded-xl px-4 py-3 border border-primary/15 text-sm text-foreground/80 leading-relaxed", children: [
                  "We'll contact you on WhatsApp to confirm your order details and arrange delivery. Your handcrafted piece will be shipped in",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "5–7 working days" }),
                  "."
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      asChild: true,
                      size: "lg",
                      className: "h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold",
                      "data-ocid": "order_confirmation.whatsapp.button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "a",
                        {
                          href: whatsappUrl,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: "flex items-center justify-center gap-2",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(SiWhatsapp, { size: 18 }),
                            "Chat with Us on WhatsApp"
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
                      className: "h-12 border-border hover:bg-muted/60 font-medium",
                      "data-ocid": "order_confirmation.continue_shopping.button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Link,
                        {
                          to: "/products",
                          className: "flex items-center justify-center gap-2",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 17 }),
                            "Continue Shopping"
                          ]
                        }
                      )
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.p,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                transition: { delay: 0.6 },
                className: "text-center text-xs text-muted-foreground mt-5",
                children: [
                  "Questions? WhatsApp us at",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "https://wa.me/919654939307",
                      className: "text-primary font-medium hover:underline",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      children: "+91 96549 39307"
                    }
                  )
                ]
              }
            )
          ]
        }
      )
    }
  ) });
}
export {
  OrderConfirmationPage as default
};
