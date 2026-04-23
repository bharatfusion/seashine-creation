import { r as reactExports, j as jsxRuntimeExports, c as cn, i as Skeleton, k as ue, n as formatDate, f as formatPrice } from "./index-DsaO0ubL.js";
import { B as Badge } from "./badge-DwkejIj-.js";
import { B as Button } from "./button-xd3H9jtZ.js";
import { C as ChevronUp, S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BwaNeVTr.js";
import { i as useOrders, n as useUpdateOrderStatus, o as useUpdatePaymentStatus } from "./useBackend-DvtH---2.js";
import { C as ChevronDown } from "./chevron-down-CKCd7yI7.js";
import "./index-Jg1QBmf-.js";
import "./index-BMrcuWIv.js";
const ORDER_STATUSES = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled"
];
const PAYMENT_STATUSES = ["pending", "paid", "refunded"];
const ALL_FILTER = "all";
const STATUS_COLORS = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  confirmed: "bg-primary/10 text-primary border-primary/20",
  shipped: "bg-blue-100 text-blue-800 border-blue-200",
  delivered: "bg-green-100 text-green-800 border-green-200",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
  paid: "bg-green-100 text-green-800 border-green-200",
  refunded: "bg-orange-100 text-orange-800 border-orange-200"
};
const FILTER_TABS = [
  { label: "All", value: ALL_FILTER },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Shipped", value: "shipped" },
  { label: "Delivered", value: "delivered" },
  { label: "Cancelled", value: "cancelled" }
];
function OrderRow({
  order,
  index,
  onOrderStatus,
  onPaymentStatus
}) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const oid = order.id.toString();
  const hasCustomization = order.customizationName || order.customizationText || order.customizationImageId;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border/60 rounded-xl overflow-hidden",
      "data-ocid": `admin.orders.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-smooth text-left gap-2",
            onClick: () => setExpanded((e) => !e),
            "aria-expanded": expanded,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-sm text-foreground", children: [
                    "#",
                    oid
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: order.customerName })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden sm:block min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate max-w-[180px]", children: order.productName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    formatDate(order.createdAt),
                    " · Qty: ",
                    order.quantity.toString()
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-primary text-sm", children: formatPrice(order.totalPrice) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: cn(
                      "text-xs border capitalize hidden sm:inline-flex",
                      STATUS_COLORS[order.orderStatus]
                    ),
                    children: order.orderStatus
                  }
                ),
                expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 16, className: "text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 16, className: "text-muted-foreground" })
              ] })
            ]
          }
        ),
        expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border/60 p-4 bg-muted/20 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide mb-1", children: "Phone" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium", children: order.customerPhone })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide mb-1", children: "Email" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium break-all", children: order.customerEmail || "—" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide mb-1", children: "Payment" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium capitalize", children: order.paymentMethod })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide mb-1", children: "Shipping Address" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground", children: order.shippingAddress })
            ] })
          ] }),
          hasCustomization && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border/60 rounded-lg p-3 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide font-medium", children: "Customisation Details" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
              order.customizationImageId && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-md overflow-hidden bg-muted shrink-0 border border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: order.customizationImageId.getDirectURL(),
                  alt: "Customer personalisation",
                  className: "w-full h-full object-cover"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 min-w-0", children: [
                order.customizationName && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Name: " }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: order.customizationName })
                ] }),
                order.customizationText && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Text: " }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: order.customizationText })
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: "Order Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: order.orderStatus,
                  onValueChange: (v) => onOrderStatus(order.id, v),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "w-36 h-8 text-sm",
                        "data-ocid": `admin.orders.status.select.${index + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ORDER_STATUSES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, className: "capitalize", children: s }, s)) })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: "Payment Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: order.paymentStatus,
                  onValueChange: (v) => onPaymentStatus(order.id, v),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "w-28 h-8 text-sm",
                        "data-ocid": `admin.orders.payment_status.select.${index + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: PAYMENT_STATUSES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, className: "capitalize", children: s }, s)) })
                  ]
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
function AdminOrdersPage() {
  const { data: orders, isLoading } = useOrders();
  const updateOrderStatus = useUpdateOrderStatus();
  const updatePaymentStatus = useUpdatePaymentStatus();
  const [filter, setFilter] = reactExports.useState(ALL_FILTER);
  async function handleOrderStatus(id, status) {
    try {
      await updateOrderStatus.mutateAsync({ id, status });
      ue.success("Order status updated");
    } catch {
      ue.error("Failed to update status");
    }
  }
  async function handlePaymentStatus(id, status) {
    try {
      await updatePaymentStatus.mutateAsync({ id, status });
      ue.success("Payment status updated");
    } catch {
      ue.error("Failed to update payment status");
    }
  }
  const filtered = filter === ALL_FILTER ? orders ?? [] : (orders ?? []).filter((o) => o.orderStatus === filter);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.orders.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Orders" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
        (orders == null ? void 0 : orders.length) ?? 0,
        " total orders"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-1.5 flex-wrap mb-5",
        role: "tablist",
        "aria-label": "Filter orders",
        children: FILTER_TABS.map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            size: "sm",
            variant: filter === value ? "default" : "outline",
            onClick: () => setFilter(value),
            className: cn(
              "rounded-full h-8 text-xs px-3.5 transition-smooth",
              filter === value ? "bg-primary text-primary-foreground" : "border-border/60 text-muted-foreground hover:text-foreground"
            ),
            "data-ocid": `admin.orders.filter.${value}.tab`,
            children: label
          },
          value
        ))
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["sk1", "sk2", "sk3", "sk4", "sk5"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full rounded-xl" }, k)) }) : !filtered.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 text-center",
        "data-ocid": "admin.orders.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl mb-3", children: "📦" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground mb-1", children: filter === ALL_FILTER ? "No orders yet" : `No ${filter} orders` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: filter === ALL_FILTER ? "Customer orders will appear here." : "Try a different filter." }),
          filter !== ALL_FILTER && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "link",
              size: "sm",
              className: "text-primary mt-2",
              onClick: () => setFilter(ALL_FILTER),
              "data-ocid": "admin.orders.filter.clear.button",
              children: "View all orders"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: filtered.map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      OrderRow,
      {
        order,
        index: i,
        onOrderStatus: handleOrderStatus,
        onPaymentStatus: handlePaymentStatus
      },
      order.id.toString()
    )) })
  ] });
}
export {
  AdminOrdersPage as default
};
