import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  ImageIcon,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingBag,
  Sparkles,
  Users,
} from "lucide-react";
import { useAllBanners, useOrders, useProducts } from "../../hooks/useBackend";

const QUICK_LINKS = [
  {
    href: "/admin/products",
    label: "Products",
    desc: "Add, edit, or delete products",
    icon: Package,
    color: "bg-primary/10 text-primary",
    ocid: "admin.dashboard.products.link",
  },
  {
    href: "/admin/orders",
    label: "Orders",
    desc: "View and manage customer orders",
    icon: ShoppingBag,
    color: "bg-accent/20 text-foreground",
    ocid: "admin.dashboard.orders.link",
  },
  {
    href: "/admin/homepage",
    label: "Homepage",
    desc: "Edit hero text and featured products",
    icon: BookOpen,
    color: "bg-primary/10 text-primary",
    ocid: "admin.dashboard.homepage.link",
  },
  {
    href: "/admin/banners",
    label: "Banners",
    desc: "Manage promotional banners",
    icon: ImageIcon,
    color: "bg-accent/20 text-foreground",
    ocid: "admin.dashboard.banners.link",
  },
  {
    href: "/admin/settings",
    label: "Settings",
    desc: "Brand info, contact details, social links",
    icon: Settings,
    color: "bg-primary/10 text-primary",
    ocid: "admin.dashboard.settings.link",
  },
  {
    href: "/admin/admins",
    label: "Admin Users",
    desc: "Control who can access this panel",
    icon: Users,
    color: "bg-accent/20 text-foreground",
    ocid: "admin.dashboard.admins.link",
  },
];

const GETTING_STARTED = [
  {
    step: "1",
    title: "Add your products",
    desc: 'Go to Products → click "Add Product". Fill in the name, price, description, and upload photos.',
  },
  {
    step: "2",
    title: "Set up your homepage",
    desc: "Go to Homepage to update the hero title, tagline, and choose which products appear as Featured.",
  },
  {
    step: "3",
    title: "Add promotional banners",
    desc: "Go to Banners to upload eye-catching images that appear at the top of your store.",
  },
  {
    step: "4",
    title: "Update your brand details",
    desc: "Go to Settings to add your phone number, WhatsApp, Instagram, and contact address.",
  },
];

export default function AdminDashboardPage() {
  const { data: products, isLoading: loadingProducts } = useProducts();
  const { data: orders, isLoading: loadingOrders } = useOrders();
  const { data: banners, isLoading: loadingBanners } = useAllBanners();
  const { identity } = useInternetIdentity();

  const totalProducts = products?.length ?? 0;
  const totalOrders = orders?.length ?? 0;
  const activeBanners = banners?.filter((b) => b.isActive).length ?? 0;
  const pendingOrders =
    orders?.filter((o) => o.orderStatus === "pending").length ?? 0;

  const isLoading = loadingProducts || loadingOrders || loadingBanners;

  return (
    <div data-ocid="admin.dashboard.page">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <LayoutDashboard size={20} className="text-primary" />
          <h1 className="font-display text-2xl font-bold text-foreground">
            Dashboard
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Welcome back! Here's an overview of your Seashine Creation store.
        </p>
        {identity && (
          <p className="text-xs text-muted-foreground mt-1 font-mono bg-muted/60 inline-block px-2 py-0.5 rounded">
            {identity.getPrincipal().toText().slice(0, 30)}…
          </p>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {[
          {
            label: "Products",
            value: totalProducts,
            loading: loadingProducts,
            ocid: "admin.dashboard.stat.products",
          },
          {
            label: "Total Orders",
            value: totalOrders,
            loading: loadingOrders,
            ocid: "admin.dashboard.stat.orders",
          },
          {
            label: "Pending Orders",
            value: pendingOrders,
            loading: loadingOrders,
            ocid: "admin.dashboard.stat.pending",
          },
          {
            label: "Active Banners",
            value: activeBanners,
            loading: loadingBanners,
            ocid: "admin.dashboard.stat.banners",
          },
        ].map(({ label, value, loading, ocid }) => (
          <div
            key={label}
            className="bg-card border border-border/60 rounded-xl p-4"
            data-ocid={ocid}
          >
            {loading ? (
              <Skeleton className="h-7 w-12 mb-1" />
            ) : (
              <p className="text-2xl font-bold text-foreground font-display">
                {value}
              </p>
            )}
            <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Quick access links */}
      <div className="mb-8">
        <h2 className="font-display font-semibold text-foreground mb-3">
          Quick Access
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {QUICK_LINKS.map(({ href, label, desc, icon: Icon, color, ocid }) => (
            <Link
              key={href}
              to={href}
              className="bg-card border border-border/60 rounded-xl p-4 flex items-start gap-3 hover:border-primary/40 hover:shadow-md transition-all duration-200 group"
              data-ocid={ocid}
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${color}`}
              >
                <Icon size={18} />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                  {label}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                  {desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Getting started */}
      {!isLoading && totalProducts === 0 && (
        <div
          className="bg-primary/5 border border-primary/20 rounded-xl p-5 mb-8"
          data-ocid="admin.dashboard.getting_started.section"
        >
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={18} className="text-primary" />
            <h2 className="font-display font-semibold text-foreground">
              Getting Started
            </h2>
            <Badge className="bg-primary/10 text-primary border-0 text-xs">
              New
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Your store is set up! Here are 4 things to do to get started:
          </p>
          <div className="space-y-3">
            {GETTING_STARTED.map(({ step, title, desc }) => (
              <div key={step} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 text-xs font-bold">
                  {step}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent orders preview */}
      {orders && orders.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-semibold text-foreground">
              Recent Orders
            </h2>
            <Link
              to="/admin/orders"
              className="text-xs text-primary hover:underline"
              data-ocid="admin.dashboard.orders.link"
            >
              View all →
            </Link>
          </div>
          <div className="bg-card border border-border/60 rounded-xl overflow-hidden">
            {orders.slice(0, 5).map((order, i) => (
              <div
                key={order.id.toString()}
                className="flex items-center justify-between px-4 py-3 border-b border-border/60 last:border-0"
                data-ocid={`admin.dashboard.order.item.${i + 1}`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {order.customerName}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {order.productName}
                  </p>
                </div>
                <div className="text-right shrink-0 ml-3">
                  <p className="text-sm font-semibold text-primary">
                    ₹{(Number(order.totalPrice) / 100).toFixed(0)}
                  </p>
                  <Badge
                    className={`text-xs border-0 ${
                      order.orderStatus === "pending"
                        ? "bg-accent/20 text-foreground"
                        : order.orderStatus === "delivered"
                          ? "bg-primary/10 text-primary"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {order.orderStatus}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
