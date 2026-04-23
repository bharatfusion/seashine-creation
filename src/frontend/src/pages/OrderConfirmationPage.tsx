import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl, formatPrice } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { CheckCircle, Package, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import Layout from "../components/Layout";

interface OrderSummary {
  orderId: string;
  productName: string;
  price: string;
  customerName: string;
}

function parseLastOrder(): OrderSummary | null {
  try {
    const raw = sessionStorage.getItem("lastOrder");
    if (!raw) return null;
    return JSON.parse(raw) as OrderSummary;
  } catch {
    return null;
  }
}

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState<OrderSummary | null>(null);

  useEffect(() => {
    const data = parseLastOrder();
    setOrder(data);
    // Clear after reading
    sessionStorage.removeItem("lastOrder");
  }, []);

  const productName = order?.productName ?? "your order";
  const price = order?.price ? formatPrice(BigInt(order.price)) : null;
  const customerName = order?.customerName;
  const orderId = order?.orderId;

  const whatsappUrl = buildWhatsAppUrl(productName, {
    name: customerName ?? "",
  });

  return (
    <Layout>
      <div
        className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-muted/20"
        data-ocid="order_confirmation.page"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-md"
          data-ocid="order_confirmation.section"
        >
          {/* Card */}
          <div className="bg-card rounded-3xl border border-border shadow-elevated overflow-hidden">
            {/* Top teal band */}
            <div className="bg-primary px-6 pt-10 pb-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary-foreground/20 mb-4"
              >
                <CheckCircle size={40} className="text-primary-foreground" />
              </motion.div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-primary-foreground mb-2">
                Order Placed Successfully!
              </h1>
              <p className="text-primary-foreground/80 text-sm">
                Thank you for choosing Seashine Creation
              </p>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5">
              {/* Order details */}
              <div className="bg-muted/50 rounded-xl p-4 space-y-3 border border-border/60">
                {orderId && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-1.5">
                      <Package size={14} />
                      Order Number
                    </span>
                    <span className="font-mono font-semibold text-foreground text-xs bg-muted px-2 py-0.5 rounded">
                      #{orderId.toString().slice(-8).toUpperCase()}
                    </span>
                  </div>
                )}
                {customerName && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Customer</span>
                    <span className="font-medium text-foreground">
                      {customerName}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Product</span>
                  <span className="font-medium text-foreground max-w-[200px] text-right truncate">
                    {productName}
                  </span>
                </div>
                {price && (
                  <div className="flex justify-between text-sm border-t border-border pt-3">
                    <span className="text-muted-foreground font-medium">
                      Total Paid
                    </span>
                    <span className="font-bold text-primary text-base">
                      {price}
                    </span>
                  </div>
                )}
              </div>

              {/* Info message */}
              <div className="bg-primary/5 rounded-xl px-4 py-3 border border-primary/15 text-sm text-foreground/80 leading-relaxed">
                We'll contact you on WhatsApp to confirm your order details and
                arrange delivery. Your handcrafted piece will be shipped in{" "}
                <span className="font-semibold text-foreground">
                  5–7 working days
                </span>
                .
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3">
                <Button
                  asChild
                  size="lg"
                  className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                  data-ocid="order_confirmation.whatsapp.button"
                >
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <SiWhatsapp size={18} />
                    Chat with Us on WhatsApp
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-12 border-border hover:bg-muted/60 font-medium"
                  data-ocid="order_confirmation.continue_shopping.button"
                >
                  <Link
                    to="/products"
                    className="flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={17} />
                    Continue Shopping
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Reassurance row */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center text-xs text-muted-foreground mt-5"
          >
            Questions? WhatsApp us at{" "}
            <a
              href="https://wa.me/919654939307"
              className="text-primary font-medium hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              +91 96549 39307
            </a>
          </motion.p>
        </motion.div>
      </div>
    </Layout>
  );
}
