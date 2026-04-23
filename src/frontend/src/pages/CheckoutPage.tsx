import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { discountedPrice, formatPrice } from "@/lib/utils";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import Layout from "../components/Layout";
import { useProduct } from "../hooks/useBackend";
import { useCreateOrder } from "../hooks/useBackend";
import { SAMPLE_PRODUCTS } from "../types";

export default function CheckoutPage() {
  const search = useSearch({ strict: false }) as Record<string, string>;
  const productId = search?.productId ? BigInt(search.productId) : undefined;
  const { data: product } = useProduct(productId);
  const navigate = useNavigate();
  const createOrder = useCreateOrder();

  const displayProduct =
    product ??
    (productId !== undefined
      ? (SAMPLE_PRODUCTS.find((p) => p.id === productId) ?? SAMPLE_PRODUCTS[0])
      : SAMPLE_PRODUCTS[0]);

  const finalPrice = discountedPrice(
    displayProduct.basePrice,
    displayProduct.discountPercent,
  );

  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    shippingAddress: "",
    customizationName: "",
    customizationText: "",
    paymentMethod: "cod" as "cod" | "razorpay",
    quantity: 1,
  });

  function updateField(key: string, value: string | number) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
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
        paymentMethod: form.paymentMethod,
      });
      navigate({ to: "/order-confirmation" });
    } catch {
      toast.error("Order failed. Please try again or contact us on WhatsApp.");
    }
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">
          Checkout
        </h1>
        <div className="gold-accent-line mb-8" />

        {/* Order summary */}
        <div className="bg-muted/40 rounded-xl p-4 flex items-center gap-4 mb-8 border border-border/60">
          <div className="w-16 h-16 rounded-lg bg-muted overflow-hidden shrink-0">
            <img
              src={
                displayProduct.images[0]?.getDirectURL() ??
                "/assets/generated/product-keychain.dim_600x600.jpg"
              }
              alt={displayProduct.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display font-semibold text-foreground truncate">
              {displayProduct.name}
            </p>
            <p className="text-primary font-semibold text-sm mt-0.5">
              {formatPrice(finalPrice)} × {form.quantity}
            </p>
          </div>
          <p className="font-bold text-foreground text-lg">
            {formatPrice(finalPrice * BigInt(form.quantity))}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                required
                placeholder="Your full name"
                value={form.customerName}
                onChange={(e) => updateField("customerName", e.target.value)}
                data-ocid="checkout.name.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone *</Label>
              <Input
                id="phone"
                required
                type="tel"
                placeholder="+91 9XXXXXXXXX"
                value={form.customerPhone}
                onChange={(e) => updateField("customerPhone", e.target.value)}
                data-ocid="checkout.phone.input"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@email.com"
              value={form.customerEmail}
              onChange={(e) => updateField("customerEmail", e.target.value)}
              data-ocid="checkout.email.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="address">Shipping Address *</Label>
            <Textarea
              id="address"
              required
              placeholder="Flat/House No, Street, City, State, PIN"
              value={form.shippingAddress}
              onChange={(e) => updateField("shippingAddress", e.target.value)}
              rows={3}
              data-ocid="checkout.address.textarea"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label htmlFor="cust-name">Name on item</Label>
              <Input
                id="cust-name"
                placeholder="Personalisation name"
                value={form.customizationName}
                onChange={(e) =>
                  updateField("customizationName", e.target.value)
                }
                data-ocid="checkout.customization_name.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="qty">Quantity</Label>
              <Input
                id="qty"
                type="number"
                min={1}
                max={10}
                value={form.quantity}
                onChange={(e) =>
                  updateField("quantity", Number(e.target.value))
                }
                data-ocid="checkout.quantity.input"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="cust-text">Custom message</Label>
            <Input
              id="cust-text"
              placeholder="Any custom text for the item"
              value={form.customizationText}
              onChange={(e) => updateField("customizationText", e.target.value)}
              data-ocid="checkout.customization_text.input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Payment Method *</Label>
            <Select
              value={form.paymentMethod}
              onValueChange={(v) => updateField("paymentMethod", v)}
            >
              <SelectTrigger data-ocid="checkout.payment_method.select">
                <SelectValue placeholder="Select payment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cod">Cash on Delivery</SelectItem>
                <SelectItem value="razorpay">
                  Online Payment (UPI / Card)
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={createOrder.isPending}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            data-ocid="checkout.place_order.submit_button"
          >
            {createOrder.isPending ? "Placing order…" : "Place Order"}
          </Button>
        </form>
      </div>
    </Layout>
  );
}
