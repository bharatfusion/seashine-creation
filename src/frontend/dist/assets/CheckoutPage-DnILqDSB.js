import { b as useSearch, u as useNavigate, S as SAMPLE_PRODUCTS, d as discountedPrice, r as reactExports, j as jsxRuntimeExports, f as formatPrice, k as ue } from "./index-DsaO0ubL.js";
import { B as Button } from "./button-xd3H9jtZ.js";
import { I as Input } from "./input-DQlEm6WU.js";
import { L as Label } from "./label-C8RAe0-p.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BwaNeVTr.js";
import { T as Textarea } from "./textarea-CQZVPP5D.js";
import { L as Layout } from "./Layout-BX-bgwin.js";
import { e as useProduct, f as useCreateOrder } from "./useBackend-DvtH---2.js";
import "./index-Jg1QBmf-.js";
import "./index-BMrcuWIv.js";
import "./chevron-down-CKCd7yI7.js";
import "./phone-DdWhWpwO.js";
import "./x-BWQUqeSD.js";
function CheckoutPage() {
  var _a;
  const search = useSearch({ strict: false });
  const productId = (search == null ? void 0 : search.productId) ? BigInt(search.productId) : void 0;
  const { data: product } = useProduct(productId);
  const navigate = useNavigate();
  const createOrder = useCreateOrder();
  const displayProduct = product ?? (productId !== void 0 ? SAMPLE_PRODUCTS.find((p) => p.id === productId) ?? SAMPLE_PRODUCTS[0] : SAMPLE_PRODUCTS[0]);
  const finalPrice = discountedPrice(
    displayProduct.basePrice,
    displayProduct.discountPercent
  );
  const [form, setForm] = reactExports.useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    shippingAddress: "",
    customizationName: "",
    customizationText: "",
    paymentMethod: "cod",
    quantity: 1
  });
  function updateField(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const totalPrice = finalPrice * BigInt(form.quantity);
      await createOrder.mutateAsync({
        productId: displayProduct.id,
        productName: displayProduct.name,
        quantity: BigInt(form.quantity),
        totalPrice,
        customerName: form.customerName,
        customerPhone: form.customerPhone,
        customerEmail: form.customerEmail,
        shippingAddress: form.shippingAddress,
        customizationName: form.customizationName,
        customizationText: form.customizationText,
        paymentMethod: form.paymentMethod
      });
      navigate({ to: "/order-confirmation" });
    } catch {
      ue.error("Order failed. Please try again or contact us on WhatsApp.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground mb-2", children: "Checkout" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gold-accent-line mb-8" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-4 flex items-center gap-4 mb-8 border border-border/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-lg bg-muted overflow-hidden shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: ((_a = displayProduct.images[0]) == null ? void 0 : _a.getDirectURL()) ?? "/assets/generated/product-keychain.dim_600x600.jpg",
          alt: displayProduct.name,
          className: "w-full h-full object-cover"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground truncate", children: displayProduct.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary font-semibold text-sm mt-0.5", children: [
          formatPrice(finalPrice),
          " × ",
          form.quantity
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-lg", children: formatPrice(finalPrice * BigInt(form.quantity)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "name", children: "Full Name *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "name",
              required: true,
              placeholder: "Your full name",
              value: form.customerName,
              onChange: (e) => updateField("customerName", e.target.value),
              "data-ocid": "checkout.name.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "phone", children: "Phone *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "phone",
              required: true,
              type: "tel",
              placeholder: "+91 9XXXXXXXXX",
              value: form.customerPhone,
              onChange: (e) => updateField("customerPhone", e.target.value),
              "data-ocid": "checkout.phone.input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", children: "Email" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "email",
            type: "email",
            placeholder: "you@email.com",
            value: form.customerEmail,
            onChange: (e) => updateField("customerEmail", e.target.value),
            "data-ocid": "checkout.email.input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "address", children: "Shipping Address *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "address",
            required: true,
            placeholder: "Flat/House No, Street, City, State, PIN",
            value: form.shippingAddress,
            onChange: (e) => updateField("shippingAddress", e.target.value),
            rows: 3,
            "data-ocid": "checkout.address.textarea"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cust-name", children: "Name on item" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "cust-name",
              placeholder: "Personalisation name",
              value: form.customizationName,
              onChange: (e) => updateField("customizationName", e.target.value),
              "data-ocid": "checkout.customization_name.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "qty", children: "Quantity" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "qty",
              type: "number",
              min: 1,
              max: 10,
              value: form.quantity,
              onChange: (e) => updateField("quantity", Number(e.target.value)),
              "data-ocid": "checkout.quantity.input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cust-text", children: "Custom message" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "cust-text",
            placeholder: "Any custom text for the item",
            value: form.customizationText,
            onChange: (e) => updateField("customizationText", e.target.value),
            "data-ocid": "checkout.customization_text.input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Payment Method *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: form.paymentMethod,
            onValueChange: (v) => updateField("paymentMethod", v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "checkout.payment_method.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select payment" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "cod", children: "Cash on Delivery" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "razorpay", children: "Online Payment (UPI / Card)" })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          size: "lg",
          disabled: createOrder.isPending,
          className: "w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold",
          "data-ocid": "checkout.place_order.submit_button",
          children: createOrder.isPending ? "Placing order…" : "Place Order"
        }
      )
    ] })
  ] }) });
}
export {
  CheckoutPage as default
};
