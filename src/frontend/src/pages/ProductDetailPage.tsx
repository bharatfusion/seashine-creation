import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  buildWhatsAppUrl,
  cn,
  discountedPrice,
  formatPrice,
  getCategoryLabel,
} from "@/lib/utils";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  CreditCard,
  ImageIcon,
  ShoppingBag,
  Truck,
  Upload,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { SiRazorpay, SiWhatsapp } from "react-icons/si";
import { toast } from "sonner";
import Layout from "../components/Layout";
import { useCreateOrder, useProduct } from "../hooks/useBackend";
import { SAMPLE_PRODUCTS, SAMPLE_PRODUCT_IMAGES } from "../types";

/* ── Types ─────────────────────────────────────────────────────────── */
interface UploadedPhoto {
  previewUrl: string;
  file: File;
  progress: number;
  done: boolean;
}

/* ── Checkout Drawer ───────────────────────────────────────────────── */
interface CheckoutDrawerProps {
  productId: bigint;
  productName: string;
  finalPrice: bigint;
  customizationName: string;
  customizationText: string;
  onSuccess: (orderId: bigint) => void;
  onCancel: () => void;
}

function CheckoutDrawer({
  productId,
  productName,
  finalPrice,
  customizationName,
  customizationText,
  onSuccess,
  onCancel,
}: CheckoutDrawerProps) {
  const createOrder = useCreateOrder();
  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    shippingAddress: "",
    paymentMethod: "cod" as "cod" | "razorpay",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function update(key: string, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  }

  function validate() {
    const next: Record<string, string> = {};
    if (!form.customerName.trim()) next.customerName = "Name is required";
    if (!form.customerPhone.trim()) next.customerPhone = "Phone is required";
    if (!form.shippingAddress.trim())
      next.shippingAddress = "Address is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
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
        paymentMethod: form.paymentMethod,
      });
      onSuccess(order.id);
    } catch {
      toast.error("Order failed. Please try again or contact us on WhatsApp.");
    }
  }

  const paymentOptions = [
    {
      id: "cod",
      label: "Cash on Delivery",
      sub: "Pay when you receive",
      icon: <Truck size={20} className="text-primary" />,
    },
    {
      id: "razorpay",
      label: "Pay Online",
      sub: "UPI, Cards, Net Banking",
      icon: <SiRazorpay size={20} className="text-primary" />,
    },
  ] as const;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mt-8 bg-card rounded-2xl border border-border shadow-elevated overflow-hidden"
      data-ocid="checkout.drawer"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-muted/30">
        <div>
          <h3 className="font-display font-semibold text-foreground text-lg">
            Complete Your Order
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {productName} — {formatPrice(finalPrice)}
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close checkout"
          className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
          data-ocid="checkout.close_button"
        >
          <X size={16} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-5 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="co-name">Full Name *</Label>
            <Input
              id="co-name"
              placeholder="Your full name"
              value={form.customerName}
              onChange={(e) => update("customerName", e.target.value)}
              data-ocid="checkout.name.input"
            />
            {errors.customerName && (
              <p
                className="text-destructive text-xs"
                data-ocid="checkout.name.field_error"
              >
                {errors.customerName}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="co-phone">Phone Number *</Label>
            <Input
              id="co-phone"
              type="tel"
              placeholder="+91 9XXXXXXXXX"
              value={form.customerPhone}
              onChange={(e) => update("customerPhone", e.target.value)}
              data-ocid="checkout.phone.input"
            />
            {errors.customerPhone && (
              <p
                className="text-destructive text-xs"
                data-ocid="checkout.phone.field_error"
              >
                {errors.customerPhone}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="co-email">Email Address</Label>
          <Input
            id="co-email"
            type="email"
            placeholder="you@example.com"
            value={form.customerEmail}
            onChange={(e) => update("customerEmail", e.target.value)}
            data-ocid="checkout.email.input"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="co-address">Shipping Address *</Label>
          <Textarea
            id="co-address"
            placeholder="Flat/House No, Street, City, State — PIN Code"
            value={form.shippingAddress}
            onChange={(e) => update("shippingAddress", e.target.value)}
            rows={3}
            data-ocid="checkout.address.textarea"
          />
          {errors.shippingAddress && (
            <p
              className="text-destructive text-xs"
              data-ocid="checkout.address.field_error"
            >
              {errors.shippingAddress}
            </p>
          )}
        </div>

        {/* Payment options */}
        <div className="space-y-2">
          <Label>Payment Method *</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {paymentOptions.map((opt) => (
              <label
                key={opt.id}
                data-ocid={`checkout.payment_${opt.id}.radio`}
                className={cn(
                  "flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-smooth",
                  form.paymentMethod === opt.id
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/40",
                )}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={opt.id}
                  checked={form.paymentMethod === opt.id}
                  onChange={() => update("paymentMethod", opt.id)}
                  className="sr-only"
                />
                <div
                  className={cn(
                    "w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-smooth",
                    form.paymentMethod === opt.id
                      ? "border-primary"
                      : "border-border",
                  )}
                >
                  {form.paymentMethod === opt.id && (
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  )}
                </div>
                {opt.icon}
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">
                    {opt.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{opt.sub}</p>
                </div>
              </label>
            ))}
          </div>
          {form.paymentMethod === "razorpay" && (
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <CreditCard size={12} />
              Secure payment via Razorpay — 256-bit SSL encrypted
            </p>
          )}
        </div>

        {/* Order Summary */}
        <div className="bg-muted/50 rounded-xl p-4 space-y-2 border border-border/60">
          <p className="text-sm font-semibold text-foreground font-display">
            Order Summary
          </p>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">{productName}</span>
            <span className="font-medium text-foreground">
              {formatPrice(finalPrice)}
            </span>
          </div>
          {customizationName && (
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Name on item:</span>
              <span>{customizationName}</span>
            </div>
          )}
          {customizationText && (
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Custom text:</span>
              <span className="max-w-[160px] text-right truncate">
                {customizationText}
              </span>
            </div>
          )}
          <div className="border-t border-border pt-2 flex justify-between font-semibold">
            <span className="text-foreground">Total</span>
            <span className="text-primary text-lg">
              {formatPrice(finalPrice)}
            </span>
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={createOrder.isPending}
          className="w-full h-14 bg-foreground hover:bg-foreground/90 text-background font-semibold text-base"
          data-ocid="checkout.confirm_order.submit_button"
        >
          {createOrder.isPending ? (
            <span
              className="flex items-center gap-2"
              data-ocid="checkout.loading_state"
            >
              <span className="animate-spin w-4 h-4 border-2 border-background/30 border-t-background rounded-full" />
              Placing Order…
            </span>
          ) : (
            "Confirm Order"
          )}
        </Button>
      </form>
    </motion.div>
  );
}

/* ── Main Page ─────────────────────────────────────────────────────── */
export default function ProductDetailPage() {
  const { productId } = useParams({ strict: false }) as { productId?: string };
  const id = productId ? BigInt(productId) : undefined;
  const { data: product, isLoading } = useProduct(id);
  const navigate = useNavigate();

  const [imgIndex, setImgIndex] = useState(0);
  const [custName, setCustName] = useState("");
  const [custText, setCustText] = useState("");
  const [custNameError, setCustNameError] = useState("");
  const [photo, setPhoto] = useState<UploadedPhoto | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const checkoutRef = useRef<HTMLDivElement>(null);

  /* ── Photo upload ── */
  function handleFile(file: File) {
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file.");
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    setPhoto({ previewUrl, file, progress: 0, done: false });
    let pct = 0;
    const interval = setInterval(() => {
      pct += 20;
      setPhoto((prev) =>
        prev ? { ...prev, progress: pct, done: pct >= 100 } : null,
      );
      if (pct >= 100) clearInterval(interval);
    }, 200);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(true);
  }

  /* ── Buy Now ── */
  function handleBuyNow() {
    if (!custName.trim()) {
      setCustNameError("Please enter your name before proceeding.");
      return;
    }
    setCustNameError("");
    setShowCheckout(true);
    setTimeout(() => {
      checkoutRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }

  function handleOrderSuccess(orderId: bigint) {
    sessionStorage.setItem(
      "lastOrder",
      JSON.stringify({
        orderId: orderId.toString(),
        productName: displayProduct.name,
        price: finalPrice.toString(),
        customerName: custName,
      }),
    );
    navigate({ to: "/order-confirmation" });
  }

  const displayProduct =
    product ??
    (id !== undefined
      ? (SAMPLE_PRODUCTS.find((p) => p.id === id) ?? SAMPLE_PRODUCTS[0])
      : SAMPLE_PRODUCTS[0]);

  const finalPrice = discountedPrice(
    displayProduct.basePrice,
    displayProduct.discountPercent,
  );
  const hasDiscount = displayProduct.discountPercent > 0n;

  const images =
    displayProduct.images.length > 0
      ? displayProduct.images.map((img) => img.getDirectURL())
      : [
          SAMPLE_PRODUCT_IMAGES[displayProduct.category] ??
            SAMPLE_PRODUCT_IMAGES.keychain,
        ];

  const whatsappUrl = buildWhatsAppUrl(displayProduct.name, {
    name: custName,
    text: custText,
  });

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-3">
              <Skeleton className="aspect-square rounded-2xl w-full" />
              <div className="flex gap-2">
                {[1, 2, 3].map((n) => (
                  <Skeleton key={n} className="w-16 h-16 rounded-lg" />
                ))}
              </div>
            </div>
            <div className="space-y-4 pt-2">
              <Skeleton className="h-5 w-28" />
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-8 w-32" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-40 w-full mt-4 rounded-xl" />
              <Skeleton className="h-14 w-full rounded-xl" />
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {/* Breadcrumb */}
        <nav
          aria-label="breadcrumb"
          className="flex items-center gap-2 text-sm text-muted-foreground mb-8"
        >
          <Link
            to="/"
            className="hover:text-primary transition-smooth"
            data-ocid="product_detail.home.link"
          >
            Home
          </Link>
          <span>/</span>
          <Link
            to="/products"
            className="hover:text-primary transition-smooth"
            data-ocid="product_detail.products.link"
          >
            Products
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium truncate max-w-[180px]">
            {displayProduct.name}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* ── Image Gallery ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-3"
            data-ocid="product_detail.images.section"
          >
            {/* Main image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted shadow-subtle">
              {images[0] ? (
                <img
                  src={images[imgIndex]}
                  alt={displayProduct.name}
                  className="w-full h-full object-cover transition-smooth"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
                  <ImageIcon size={48} className="text-primary/40 mb-3" />
                  <p className="text-primary/60 font-display font-medium text-center px-6">
                    {displayProduct.name}
                  </p>
                </div>
              )}

              {hasDiscount && (
                <div className="absolute top-4 left-4">
                  <Badge className="bg-accent text-accent-foreground font-bold text-xs px-2.5 py-1 shadow-subtle">
                    -{Number(displayProduct.discountPercent)}% OFF
                  </Badge>
                </div>
              )}

              {images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-foreground/60 backdrop-blur-sm text-background text-xs font-medium px-2.5 py-1 rounded-full">
                  {imgIndex + 1} / {images.length}
                </div>
              )}

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setImgIndex(
                        (v) => (v - 1 + images.length) % images.length,
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center shadow-subtle hover:bg-card hover:scale-105 transition-smooth"
                    data-ocid="product_detail.img_prev.button"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setImgIndex((v) => (v + 1) % images.length)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center shadow-subtle hover:bg-card hover:scale-105 transition-smooth"
                    data-ocid="product_detail.img_next.button"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setImgIndex(i)}
                    aria-label={`View image ${i + 1}`}
                    className={cn(
                      "shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-smooth",
                      imgIndex === i
                        ? "border-primary ring-1 ring-primary/30"
                        : "border-border hover:border-primary/50",
                    )}
                    data-ocid={`product_detail.thumbnail.${i + 1}`}
                  >
                    <img
                      src={src}
                      alt={`Product view ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* ── Product Info ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-5"
          >
            <div>
              <Badge
                variant="secondary"
                className="mb-3 bg-primary/10 text-primary border-0 text-xs uppercase tracking-wider font-semibold"
                data-ocid="product_detail.category.badge"
              >
                {getCategoryLabel(displayProduct.category)}
              </Badge>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-snug mb-3">
                {displayProduct.name}
              </h1>
              <div className="gold-accent-line mb-4" />
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-3xl font-bold text-primary">
                  {formatPrice(finalPrice)}
                </span>
                {hasDiscount && (
                  <>
                    <span className="text-xl text-muted-foreground line-through">
                      {formatPrice(displayProduct.basePrice)}
                    </span>
                    <Badge className="bg-accent/15 text-accent-foreground border-accent/30 text-xs font-semibold">
                      Save {Number(displayProduct.discountPercent)}%
                    </Badge>
                  </>
                )}
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {displayProduct.description}
            </p>

            {/* ── Customisation Form ── */}
            <div className="bg-muted/40 rounded-2xl p-5 space-y-5 border border-border/60">
              <div>
                <h2 className="font-display font-semibold text-foreground text-lg">
                  Customise Your Order
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  All fields optional except Your Name
                </p>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="cust-name" className="text-sm font-medium">
                  Your Name *
                </Label>
                <Input
                  id="cust-name"
                  placeholder="Enter your name"
                  value={custName}
                  onChange={(e) => {
                    setCustName(e.target.value);
                    setCustNameError("");
                  }}
                  className={cn(
                    "bg-card",
                    custNameError && "border-destructive",
                  )}
                  data-ocid="product_detail.customization_name.input"
                />
                {custNameError && (
                  <p
                    className="text-destructive text-xs"
                    data-ocid="product_detail.customization_name.field_error"
                  >
                    {custNameError}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="cust-text" className="text-sm font-medium">
                  Custom Text
                </Label>
                <Textarea
                  id="cust-text"
                  placeholder="Any message or text to include..."
                  value={custText}
                  onChange={(e) => setCustText(e.target.value)}
                  className="bg-card resize-none"
                  rows={2}
                  data-ocid="product_detail.customization_text.textarea"
                />
              </div>

              {/* Photo upload */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Upload Photo</Label>
                <p className="text-xs text-muted-foreground">
                  Image upload used for custom photo engraving
                </p>

                {!photo ? (
                  <button
                    type="button"
                    className={cn(
                      "w-full border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-smooth",
                      isDragging
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/60 hover:bg-muted/60",
                    )}
                    onDragOver={handleDragOver}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileRef.current?.click()}
                    data-ocid="product_detail.photo_upload.dropzone"
                    aria-label="Upload photo — click or drag and drop"
                  >
                    <Upload
                      size={28}
                      className={cn(
                        "mx-auto mb-2 transition-smooth",
                        isDragging ? "text-primary" : "text-muted-foreground",
                      )}
                    />
                    <p className="text-sm font-medium text-foreground">
                      Drag & drop or click to upload
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      JPG, PNG, HEIC — max 10 MB
                    </p>
                  </button>
                ) : (
                  <div className="rounded-xl border border-border bg-card p-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={photo.previewUrl}
                        alt="Uploaded preview"
                        className="w-14 h-14 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {photo.file.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {(photo.file.size / 1024).toFixed(0)} KB
                        </p>
                        {!photo.done && (
                          <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary transition-all duration-200 rounded-full"
                              style={{ width: `${photo.progress}%` }}
                            />
                          </div>
                        )}
                        {photo.done && (
                          <p className="text-xs text-primary mt-1 font-medium">
                            ✓ Uploaded successfully
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setPhoto(null)}
                        aria-label="Remove photo"
                        className="shrink-0 w-7 h-7 rounded-full bg-muted flex items-center justify-center hover:bg-destructive/10 hover:text-destructive transition-smooth"
                        data-ocid="product_detail.photo_remove.button"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                )}

                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFile(file);
                  }}
                  data-ocid="product_detail.photo_upload.upload_button"
                />
              </div>
            </div>

            {/* ── CTAs ── */}
            <div className="flex flex-col gap-3 pt-1">
              <Button
                asChild
                size="lg"
                className="h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base shadow-subtle"
                data-ocid="product_detail.order_whatsapp.button"
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <SiWhatsapp size={20} />
                  Order on WhatsApp
                </a>
              </Button>

              <Button
                type="button"
                size="lg"
                onClick={handleBuyNow}
                className="h-14 bg-foreground hover:bg-foreground/90 text-background font-semibold text-base"
                data-ocid="product_detail.buy_now.button"
              >
                <ShoppingBag size={20} className="mr-2" />
                Buy Now
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex items-center justify-center gap-5 text-xs text-muted-foreground flex-wrap">
              <span className="flex items-center gap-1">
                <Truck size={13} className="text-primary" />
                Ships in 5–7 days
              </span>
              <span className="flex items-center gap-1">
                <CreditCard size={13} className="text-primary" />
                Secure checkout
              </span>
              <span className="flex items-center gap-1">
                <SiWhatsapp size={13} className="text-primary" />
                COD available
              </span>
            </div>
          </motion.div>
        </div>

        {/* ── Inline Checkout ── */}
        <div ref={checkoutRef}>
          {showCheckout && (
            <CheckoutDrawer
              productId={displayProduct.id}
              productName={displayProduct.name}
              finalPrice={finalPrice}
              customizationName={custName}
              customizationText={custText}
              onSuccess={handleOrderSuccess}
              onCancel={() => setShowCheckout(false)}
            />
          )}
        </div>
      </div>
    </Layout>
  );
}
