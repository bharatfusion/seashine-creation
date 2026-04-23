import { h as useParams, u as useNavigate, r as reactExports, S as SAMPLE_PRODUCTS, d as discountedPrice, a as SAMPLE_PRODUCT_IMAGES, e as buildWhatsAppUrl, j as jsxRuntimeExports, i as Skeleton, L as Link, c as cn, g as getCategoryLabel, f as formatPrice, k as ue } from "./index-DsaO0ubL.js";
import { B as Badge } from "./badge-DwkejIj-.js";
import { B as Button } from "./button-xd3H9jtZ.js";
import { I as Input } from "./input-DQlEm6WU.js";
import { L as Label } from "./label-C8RAe0-p.js";
import { T as Textarea } from "./textarea-CQZVPP5D.js";
import { L as Layout, S as SiWhatsapp, a as SiRazorpay } from "./Layout-BX-bgwin.js";
import { c as createLucideIcon, e as useProduct, f as useCreateOrder } from "./useBackend-DvtH---2.js";
import { m as motion } from "./proxy-B5pTzH3L.js";
import { I as Image } from "./image-D-LFKlJw.js";
import { C as ChevronLeft, a as ChevronRight } from "./chevron-right-0GVeBAx0.js";
import { X } from "./x-BWQUqeSD.js";
import { S as ShoppingBag } from "./shopping-bag-DHr7fAWR.js";
import "./phone-DdWhWpwO.js";
import "./chevron-down-CKCd7yI7.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
  ["path", { d: "M15 18H9", key: "1lyqi6" }],
  [
    "path",
    {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i"
    }
  ],
  ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
];
const Truck = createLucideIcon("truck", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode);
function CheckoutDrawer({
  productId,
  productName,
  finalPrice,
  customizationName,
  customizationText,
  onSuccess,
  onCancel
}) {
  const createOrder = useCreateOrder();
  const [form, setForm] = reactExports.useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    shippingAddress: "",
    paymentMethod: "cod"
  });
  const [errors, setErrors] = reactExports.useState({});
  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  }
  function validate() {
    const next = {};
    if (!form.customerName.trim()) next.customerName = "Name is required";
    if (!form.customerPhone.trim()) next.customerPhone = "Phone is required";
    if (!form.shippingAddress.trim())
      next.shippingAddress = "Address is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    try {
      const order = await createOrder.mutateAsync({
        productId,
        productName,
        quantity: 1n,
        totalPrice: finalPrice,
        customerName: form.customerName,
        customerPhone: form.customerPhone,
        customerEmail: form.customerEmail,
        shippingAddress: form.shippingAddress,
        customizationName,
        customizationText,
        paymentMethod: form.paymentMethod
      });
      onSuccess(order.id);
    } catch {
      ue.error("Order failed. Please try again or contact us on WhatsApp.");
    }
  }
  const paymentOptions = [
    {
      id: "cod",
      label: "Cash on Delivery",
      sub: "Pay when you receive",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { size: 20, className: "text-primary" })
    },
    {
      id: "razorpay",
      label: "Pay Online",
      sub: "UPI, Cards, Net Banking",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(SiRazorpay, { size: 20, className: "text-primary" })
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3 },
      className: "mt-8 bg-card rounded-2xl border border-border shadow-elevated overflow-hidden",
      "data-ocid": "checkout.drawer",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-5 py-4 border-b border-border bg-muted/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-lg", children: "Complete Your Order" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
              productName,
              " — ",
              formatPrice(finalPrice)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onCancel,
              "aria-label": "Close checkout",
              className: "w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth",
              "data-ocid": "checkout.close_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "p-5 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "co-name", children: "Full Name *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "co-name",
                  placeholder: "Your full name",
                  value: form.customerName,
                  onChange: (e) => update("customerName", e.target.value),
                  "data-ocid": "checkout.name.input"
                }
              ),
              errors.customerName && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-destructive text-xs",
                  "data-ocid": "checkout.name.field_error",
                  children: errors.customerName
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "co-phone", children: "Phone Number *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "co-phone",
                  type: "tel",
                  placeholder: "+91 9XXXXXXXXX",
                  value: form.customerPhone,
                  onChange: (e) => update("customerPhone", e.target.value),
                  "data-ocid": "checkout.phone.input"
                }
              ),
              errors.customerPhone && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-destructive text-xs",
                  "data-ocid": "checkout.phone.field_error",
                  children: errors.customerPhone
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "co-email", children: "Email Address" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "co-email",
                type: "email",
                placeholder: "you@example.com",
                value: form.customerEmail,
                onChange: (e) => update("customerEmail", e.target.value),
                "data-ocid": "checkout.email.input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "co-address", children: "Shipping Address *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "co-address",
                placeholder: "Flat/House No, Street, City, State — PIN Code",
                value: form.shippingAddress,
                onChange: (e) => update("shippingAddress", e.target.value),
                rows: 3,
                "data-ocid": "checkout.address.textarea"
              }
            ),
            errors.shippingAddress && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-destructive text-xs",
                "data-ocid": "checkout.address.field_error",
                children: errors.shippingAddress
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Payment Method *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: paymentOptions.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "label",
              {
                "data-ocid": `checkout.payment_${opt.id}.radio`,
                className: cn(
                  "flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-smooth",
                  form.paymentMethod === opt.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                ),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "radio",
                      name: "paymentMethod",
                      value: opt.id,
                      checked: form.paymentMethod === opt.id,
                      onChange: () => update("paymentMethod", opt.id),
                      className: "sr-only"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: cn(
                        "w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-smooth",
                        form.paymentMethod === opt.id ? "border-primary" : "border-border"
                      ),
                      children: form.paymentMethod === opt.id && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-primary" })
                    }
                  ),
                  opt.icon,
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: opt.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: opt.sub })
                  ] })
                ]
              },
              opt.id
            )) }),
            form.paymentMethod === "razorpay" && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 12 }),
              "Secure payment via Razorpay — 256-bit SSL encrypted"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-xl p-4 space-y-2 border border-border/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground font-display", children: "Order Summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: productName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: formatPrice(finalPrice) })
            ] }),
            customizationName && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Name on item:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: customizationName })
            ] }),
            customizationText && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Custom text:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "max-w-[160px] text-right truncate", children: customizationText })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-2 flex justify-between font-semibold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-lg", children: formatPrice(finalPrice) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              size: "lg",
              disabled: createOrder.isPending,
              className: "w-full h-14 bg-foreground hover:bg-foreground/90 text-background font-semibold text-base",
              "data-ocid": "checkout.confirm_order.submit_button",
              children: createOrder.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "flex items-center gap-2",
                  "data-ocid": "checkout.loading_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-spin w-4 h-4 border-2 border-background/30 border-t-background rounded-full" }),
                    "Placing Order…"
                  ]
                }
              ) : "Confirm Order"
            }
          )
        ] })
      ]
    }
  );
}
function ProductDetailPage() {
  const { productId } = useParams({ strict: false });
  const id = productId ? BigInt(productId) : void 0;
  const { data: product, isLoading } = useProduct(id);
  const navigate = useNavigate();
  const [imgIndex, setImgIndex] = reactExports.useState(0);
  const [custName, setCustName] = reactExports.useState("");
  const [custText, setCustText] = reactExports.useState("");
  const [custNameError, setCustNameError] = reactExports.useState("");
  const [photo, setPhoto] = reactExports.useState(null);
  const [isDragging, setIsDragging] = reactExports.useState(false);
  const [showCheckout, setShowCheckout] = reactExports.useState(false);
  const fileRef = reactExports.useRef(null);
  const checkoutRef = reactExports.useRef(null);
  function handleFile(file) {
    if (!file.type.startsWith("image/")) {
      ue.error("Please upload an image file.");
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    setPhoto({ previewUrl, file, progress: 0, done: false });
    let pct = 0;
    const interval = setInterval(() => {
      pct += 20;
      setPhoto(
        (prev) => prev ? { ...prev, progress: pct, done: pct >= 100 } : null
      );
      if (pct >= 100) clearInterval(interval);
    }, 200);
  }
  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }
  function handleDragOver(e) {
    e.preventDefault();
    setIsDragging(true);
  }
  function handleBuyNow() {
    if (!custName.trim()) {
      setCustNameError("Please enter your name before proceeding.");
      return;
    }
    setCustNameError("");
    setShowCheckout(true);
    setTimeout(() => {
      var _a;
      (_a = checkoutRef.current) == null ? void 0 : _a.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 100);
  }
  function handleOrderSuccess(orderId) {
    sessionStorage.setItem(
      "lastOrder",
      JSON.stringify({
        orderId: orderId.toString(),
        productName: displayProduct.name,
        price: finalPrice.toString(),
        customerName: custName
      })
    );
    navigate({ to: "/order-confirmation" });
  }
  const displayProduct = product ?? (id !== void 0 ? SAMPLE_PRODUCTS.find((p) => p.id === id) ?? SAMPLE_PRODUCTS[0] : SAMPLE_PRODUCTS[0]);
  const finalPrice = discountedPrice(
    displayProduct.basePrice,
    displayProduct.discountPercent
  );
  const hasDiscount = displayProduct.discountPercent > 0n;
  const images = displayProduct.images.length > 0 ? displayProduct.images.map((img) => img.getDirectURL()) : [
    SAMPLE_PRODUCT_IMAGES[displayProduct.category] ?? SAMPLE_PRODUCT_IMAGES.keychain
  ];
  const whatsappUrl = buildWhatsAppUrl(displayProduct.name, {
    name: custName,
    text: custText
  });
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square rounded-2xl w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-16 h-16 rounded-lg" }, n)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-28" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-3/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-32" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-5/6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full mt-4 rounded-xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-xl" })
      ] })
    ] }) }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "nav",
      {
        "aria-label": "breadcrumb",
        className: "flex items-center gap-2 text-sm text-muted-foreground mb-8",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/",
              className: "hover:text-primary transition-smooth",
              "data-ocid": "product_detail.home.link",
              children: "Home"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/products",
              className: "hover:text-primary transition-smooth",
              "data-ocid": "product_detail.products.link",
              children: "Products"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium truncate max-w-[180px]", children: displayProduct.name })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -20 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.5 },
          className: "space-y-3",
          "data-ocid": "product_detail.images.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-square rounded-2xl overflow-hidden bg-muted shadow-subtle", children: [
              images[0] ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: images[imgIndex],
                  alt: displayProduct.name,
                  className: "w-full h-full object-cover transition-smooth"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { size: 48, className: "text-primary/40 mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary/60 font-display font-medium text-center px-6", children: displayProduct.name })
              ] }),
              hasDiscount && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 left-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-accent text-accent-foreground font-bold text-xs px-2.5 py-1 shadow-subtle", children: [
                "-",
                Number(displayProduct.discountPercent),
                "% OFF"
              ] }) }),
              images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 left-1/2 -translate-x-1/2 bg-foreground/60 backdrop-blur-sm text-background text-xs font-medium px-2.5 py-1 rounded-full", children: [
                imgIndex + 1,
                " / ",
                images.length
              ] }),
              images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setImgIndex(
                      (v) => (v - 1 + images.length) % images.length
                    ),
                    "aria-label": "Previous image",
                    className: "absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center shadow-subtle hover:bg-card hover:scale-105 transition-smooth",
                    "data-ocid": "product_detail.img_prev.button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 18 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setImgIndex((v) => (v + 1) % images.length),
                    "aria-label": "Next image",
                    className: "absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center shadow-subtle hover:bg-card hover:scale-105 transition-smooth",
                    "data-ocid": "product_detail.img_next.button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18 })
                  }
                )
              ] })
            ] }),
            images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 overflow-x-auto pb-1", children: images.map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setImgIndex(i),
                "aria-label": `View image ${i + 1}`,
                className: cn(
                  "shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-smooth",
                  imgIndex === i ? "border-primary ring-1 ring-primary/30" : "border-border hover:border-primary/50"
                ),
                "data-ocid": `product_detail.thumbnail.${i + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src,
                    alt: `Product view ${i + 1}`,
                    className: "w-full h-full object-cover"
                  }
                )
              },
              src
            )) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 20 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.5, delay: 0.1 },
          className: "space-y-5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "secondary",
                  className: "mb-3 bg-primary/10 text-primary border-0 text-xs uppercase tracking-wider font-semibold",
                  "data-ocid": "product_detail.category.badge",
                  children: getCategoryLabel(displayProduct.category)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl sm:text-4xl font-bold text-foreground leading-snug mb-3", children: displayProduct.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gold-accent-line mb-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-3 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-bold text-primary", children: formatPrice(finalPrice) }),
                hasDiscount && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl text-muted-foreground line-through", children: formatPrice(displayProduct.basePrice) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-accent/15 text-accent-foreground border-accent/30 text-xs font-semibold", children: [
                    "Save ",
                    Number(displayProduct.discountPercent),
                    "%"
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: displayProduct.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-2xl p-5 space-y-5 border border-border/60", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-lg", children: "Customise Your Order" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "All fields optional except Your Name" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cust-name", className: "text-sm font-medium", children: "Your Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "cust-name",
                    placeholder: "Enter your name",
                    value: custName,
                    onChange: (e) => {
                      setCustName(e.target.value);
                      setCustNameError("");
                    },
                    className: cn(
                      "bg-card",
                      custNameError && "border-destructive"
                    ),
                    "data-ocid": "product_detail.customization_name.input"
                  }
                ),
                custNameError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-destructive text-xs",
                    "data-ocid": "product_detail.customization_name.field_error",
                    children: custNameError
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cust-text", className: "text-sm font-medium", children: "Custom Text" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "cust-text",
                    placeholder: "Any message or text to include...",
                    value: custText,
                    onChange: (e) => setCustText(e.target.value),
                    className: "bg-card resize-none",
                    rows: 2,
                    "data-ocid": "product_detail.customization_text.textarea"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: "Upload Photo" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Image upload used for custom photo engraving" }),
                !photo ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    className: cn(
                      "w-full border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-smooth",
                      isDragging ? "border-primary bg-primary/5" : "border-border hover:border-primary/60 hover:bg-muted/60"
                    ),
                    onDragOver: handleDragOver,
                    onDragLeave: () => setIsDragging(false),
                    onDrop: handleDrop,
                    onClick: () => {
                      var _a;
                      return (_a = fileRef.current) == null ? void 0 : _a.click();
                    },
                    "data-ocid": "product_detail.photo_upload.dropzone",
                    "aria-label": "Upload photo — click or drag and drop",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Upload,
                        {
                          size: 28,
                          className: cn(
                            "mx-auto mb-2 transition-smooth",
                            isDragging ? "text-primary" : "text-muted-foreground"
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Drag & drop or click to upload" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "JPG, PNG, HEIC — max 10 MB" })
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-card p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: photo.previewUrl,
                      alt: "Uploaded preview",
                      className: "w-14 h-14 rounded-lg object-cover shrink-0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: photo.file.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      (photo.file.size / 1024).toFixed(0),
                      " KB"
                    ] }),
                    !photo.done && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "h-full bg-primary transition-all duration-200 rounded-full",
                        style: { width: `${photo.progress}%` }
                      }
                    ) }),
                    photo.done && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary mt-1 font-medium", children: "✓ Uploaded successfully" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setPhoto(null),
                      "aria-label": "Remove photo",
                      className: "shrink-0 w-7 h-7 rounded-full bg-muted flex items-center justify-center hover:bg-destructive/10 hover:text-destructive transition-smooth",
                      "data-ocid": "product_detail.photo_remove.button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
                    }
                  )
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    ref: fileRef,
                    type: "file",
                    accept: "image/*",
                    className: "sr-only",
                    onChange: (e) => {
                      var _a;
                      const file = (_a = e.target.files) == null ? void 0 : _a[0];
                      if (file) handleFile(file);
                    },
                    "data-ocid": "product_detail.photo_upload.upload_button"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  asChild: true,
                  size: "lg",
                  className: "h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base shadow-subtle",
                  "data-ocid": "product_detail.order_whatsapp.button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: whatsappUrl,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "flex items-center justify-center gap-2",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SiWhatsapp, { size: 20 }),
                        "Order on WhatsApp"
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  size: "lg",
                  onClick: handleBuyNow,
                  className: "h-14 bg-foreground hover:bg-foreground/90 text-background font-semibold text-base",
                  "data-ocid": "product_detail.buy_now.button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { size: 20, className: "mr-2" }),
                    "Buy Now"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-5 text-xs text-muted-foreground flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { size: 13, className: "text-primary" }),
                "Ships in 5–7 days"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 13, className: "text-primary" }),
                "Secure checkout"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SiWhatsapp, { size: 13, className: "text-primary" }),
                "COD available"
              ] })
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: checkoutRef, children: showCheckout && /* @__PURE__ */ jsxRuntimeExports.jsx(
      CheckoutDrawer,
      {
        productId: displayProduct.id,
        productName: displayProduct.name,
        finalPrice,
        customizationName: custName,
        customizationText: custText,
        onSuccess: handleOrderSuccess,
        onCancel: () => setShowCheckout(false)
      }
    ) })
  ] }) });
}
export {
  ProductDetailPage as default
};
