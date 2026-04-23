import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { formatDate, formatPrice } from "@/lib/utils";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useOrders,
  useUpdateOrderStatus,
  useUpdatePaymentStatus,
} from "../../hooks/useBackend";
import type { Order, OrderStatus, PaymentStatus } from "../../types";

const ORDER_STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
];
const PAYMENT_STATUSES: PaymentStatus[] = ["pending", "paid", "refunded"];
const ALL_FILTER = "all";
type FilterStatus = OrderStatus | typeof ALL_FILTER;

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  confirmed: "bg-primary/10 text-primary border-primary/20",
  shipped: "bg-blue-100 text-blue-800 border-blue-200",
  delivered: "bg-green-100 text-green-800 border-green-200",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
  paid: "bg-green-100 text-green-800 border-green-200",
  refunded: "bg-orange-100 text-orange-800 border-orange-200",
};

const FILTER_TABS: { label: string; value: FilterStatus }[] = [
  { label: "All", value: ALL_FILTER },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Shipped", value: "shipped" },
  { label: "Delivered", value: "delivered" },
  { label: "Cancelled", value: "cancelled" },
];

function OrderRow({
  order,
  index,
  onOrderStatus,
  onPaymentStatus,
}: {
  order: Order;
  index: number;
  onOrderStatus: (id: bigint, status: OrderStatus) => void;
  onPaymentStatus: (id: bigint, status: PaymentStatus) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const oid = order.id.toString();
  const hasCustomization =
    order.customizationName ||
    order.customizationText ||
    order.customizationImageId;

  return (
    <div
      className="bg-card border border-border/60 rounded-xl overflow-hidden"
      data-ocid={`admin.orders.item.${index + 1}`}
    >
      <button
        type="button"
        className="w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-smooth text-left gap-2"
        onClick={() => setExpanded((e) => !e)}
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-4 min-w-0">
          <div className="shrink-0">
            <p className="font-semibold text-sm text-foreground">#{oid}</p>
            <p className="text-xs text-muted-foreground">
              {order.customerName}
            </p>
          </div>
          <div className="hidden sm:block min-w-0">
            <p className="text-sm font-medium text-foreground truncate max-w-[180px]">
              {order.productName}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatDate(order.createdAt)} · Qty: {order.quantity.toString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <p className="font-bold text-primary text-sm">
            {formatPrice(order.totalPrice)}
          </p>
          <Badge
            className={cn(
              "text-xs border capitalize hidden sm:inline-flex",
              STATUS_COLORS[order.orderStatus],
            )}
          >
            {order.orderStatus}
          </Badge>
          {expanded ? (
            <ChevronUp size={16} className="text-muted-foreground" />
          ) : (
            <ChevronDown size={16} className="text-muted-foreground" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="border-t border-border/60 p-4 bg-muted/20 space-y-5">
          {/* Customer info grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                Phone
              </p>
              <p className="text-foreground font-medium">
                {order.customerPhone}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                Email
              </p>
              <p className="text-foreground font-medium break-all">
                {order.customerEmail || "—"}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                Payment
              </p>
              <p className="text-foreground font-medium capitalize">
                {order.paymentMethod}
              </p>
            </div>
            <div className="col-span-2">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                Shipping Address
              </p>
              <p className="text-foreground">{order.shippingAddress}</p>
            </div>
          </div>

          {/* Customization */}
          {hasCustomization && (
            <div className="border border-border/60 rounded-lg p-3 space-y-2">
              <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
                Customisation Details
              </p>
              <div className="flex items-start gap-4">
                {order.customizationImageId && (
                  <div className="w-16 h-16 rounded-md overflow-hidden bg-muted shrink-0 border border-border/60">
                    <img
                      src={order.customizationImageId.getDirectURL()}
                      alt="Customer personalisation"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="space-y-1 min-w-0">
                  {order.customizationName && (
                    <p className="text-sm">
                      <span className="text-muted-foreground">Name: </span>
                      <span className="font-medium text-foreground">
                        {order.customizationName}
                      </span>
                    </p>
                  )}
                  {order.customizationText && (
                    <p className="text-sm">
                      <span className="text-muted-foreground">Text: </span>
                      <span className="font-medium text-foreground">
                        {order.customizationText}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Status controls */}
          <div className="flex flex-wrap gap-4">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground font-medium">
                Order Status
              </p>
              <Select
                value={order.orderStatus}
                onValueChange={(v) => onOrderStatus(order.id, v as OrderStatus)}
              >
                <SelectTrigger
                  className="w-36 h-8 text-sm"
                  data-ocid={`admin.orders.status.select.${index + 1}`}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ORDER_STATUSES.map((s) => (
                    <SelectItem key={s} value={s} className="capitalize">
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground font-medium">
                Payment Status
              </p>
              <Select
                value={order.paymentStatus}
                onValueChange={(v) =>
                  onPaymentStatus(order.id, v as PaymentStatus)
                }
              >
                <SelectTrigger
                  className="w-28 h-8 text-sm"
                  data-ocid={`admin.orders.payment_status.select.${index + 1}`}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PAYMENT_STATUSES.map((s) => (
                    <SelectItem key={s} value={s} className="capitalize">
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminOrdersPage() {
  const { data: orders, isLoading } = useOrders();
  const updateOrderStatus = useUpdateOrderStatus();
  const updatePaymentStatus = useUpdatePaymentStatus();
  const [filter, setFilter] = useState<FilterStatus>(ALL_FILTER);

  async function handleOrderStatus(id: bigint, status: OrderStatus) {
    try {
      await updateOrderStatus.mutateAsync({ id, status });
      toast.success("Order status updated");
    } catch {
      toast.error("Failed to update status");
    }
  }

  async function handlePaymentStatus(id: bigint, status: PaymentStatus) {
    try {
      await updatePaymentStatus.mutateAsync({ id, status });
      toast.success("Payment status updated");
    } catch {
      toast.error("Failed to update payment status");
    }
  }

  const filtered =
    filter === ALL_FILTER
      ? (orders ?? [])
      : (orders ?? []).filter((o) => o.orderStatus === filter);

  return (
    <div data-ocid="admin.orders.page">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-foreground">
          Orders
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          {orders?.length ?? 0} total orders
        </p>
      </div>

      {/* Filter tabs */}
      <div
        className="flex gap-1.5 flex-wrap mb-5"
        role="tablist"
        aria-label="Filter orders"
      >
        {FILTER_TABS.map(({ label, value }) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={filter === value ? "default" : "outline"}
            onClick={() => setFilter(value)}
            className={cn(
              "rounded-full h-8 text-xs px-3.5 transition-smooth",
              filter === value
                ? "bg-primary text-primary-foreground"
                : "border-border/60 text-muted-foreground hover:text-foreground",
            )}
            data-ocid={`admin.orders.filter.${value}.tab`}
          >
            {label}
          </Button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {(["sk1", "sk2", "sk3", "sk4", "sk5"] as const).map((k) => (
            <Skeleton key={k} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      ) : !filtered.length ? (
        <div
          className="flex flex-col items-center justify-center py-20 text-center"
          data-ocid="admin.orders.empty_state"
        >
          <p className="text-3xl mb-3">📦</p>
          <h3 className="font-display text-lg font-semibold text-foreground mb-1">
            {filter === ALL_FILTER ? "No orders yet" : `No ${filter} orders`}
          </h3>
          <p className="text-muted-foreground text-sm">
            {filter === ALL_FILTER
              ? "Customer orders will appear here."
              : "Try a different filter."}
          </p>
          {filter !== ALL_FILTER && (
            <Button
              variant="link"
              size="sm"
              className="text-primary mt-2"
              onClick={() => setFilter(ALL_FILTER)}
              data-ocid="admin.orders.filter.clear.button"
            >
              View all orders
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((order, i) => (
            <OrderRow
              key={order.id.toString()}
              order={order}
              index={i}
              onOrderStatus={handleOrderStatus}
              onPaymentStatus={handlePaymentStatus}
            />
          ))}
        </div>
      )}
    </div>
  );
}
