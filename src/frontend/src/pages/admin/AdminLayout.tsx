import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
  BookOpen,
  Home,
  ImageIcon,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShoppingBag,
  Users,
} from "lucide-react";
import Layout from "../../components/Layout";
import { useIsAdmin } from "../../hooks/useBackend";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/homepage", label: "Homepage", icon: BookOpen },
  { href: "/admin/banners", label: "Banners", icon: ImageIcon },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/admins", label: "Admin Users", icon: Users },
];

export default function AdminLayout() {
  const { loginStatus, login, clear } = useInternetIdentity();
  const { data: isAdmin, isLoading } = useIsAdmin();
  const { location } = useRouterState();

  if (loginStatus !== "success") {
    return (
      <Layout hideFooter>
        <div className="min-h-[80vh] flex items-center justify-center px-4">
          <div className="text-center max-w-sm" data-ocid="admin.login.section">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-5">
              <LayoutDashboard size={28} className="text-primary" />
            </div>
            <h1 className="font-display text-2xl font-bold text-foreground mb-2">
              Admin Panel
            </h1>
            <p className="text-muted-foreground text-sm mb-6">
              Sign in with Internet Identity to manage your store.
            </p>
            <Button
              onClick={() => login()}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8"
              data-ocid="admin.login.button"
            >
              Sign In
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  if (isLoading) {
    return (
      <Layout hideFooter>
        <div className="min-h-[60vh] flex items-center justify-center">
          <p className="text-muted-foreground text-sm">Checking permissions…</p>
        </div>
      </Layout>
    );
  }

  if (!isAdmin) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center px-4 text-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground mb-2">
              Access Denied
            </h2>
            <p className="text-muted-foreground text-sm">
              You don't have admin permissions.
            </p>
            <Button asChild variant="link" className="text-primary mt-3">
              <Link to="/">Go Home</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  function isActive(href: string, exact = false) {
    if (exact) return location.pathname === href;
    return (
      location.pathname === href ||
      (href !== "/admin" && location.pathname.startsWith(href))
    );
  }

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="w-56 shrink-0 bg-card border-r hidden md:flex flex-col">
        <div className="p-5 border-b">
          <Link to="/" className="flex items-center gap-2">
            <Home size={14} className="text-muted-foreground" />
            <span className="font-display font-semibold text-primary text-lg">
              Seashine Admin
            </span>
          </Link>
        </div>
        <nav className="flex-1 py-4 px-3 space-y-0.5 overflow-y-auto">
          {NAV_ITEMS.map(({ href, label, icon: Icon, exact }) => (
            <Link
              key={href}
              to={href}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth",
                isActive(href, exact)
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
              data-ocid={`admin.nav.${label.toLowerCase().replace(" ", "_")}.link`}
            >
              <Icon size={17} />
              {label}
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t">
          <button
            type="button"
            onClick={() => clear()}
            className="flex items-center gap-2.5 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-muted-foreground hover:bg-destructive/5 hover:text-destructive transition-smooth"
            data-ocid="admin.logout.button"
          >
            <LogOut size={17} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile top bar */}
        <div className="md:hidden flex items-center gap-2 px-4 h-14 bg-card border-b overflow-x-auto">
          <span className="font-display font-semibold text-primary shrink-0 mr-1">
            Admin
          </span>
          <div className="flex gap-1">
            {NAV_ITEMS.map(({ href, label, icon: Icon, exact }) => (
              <Link
                key={href}
                to={href}
                className={cn(
                  "p-2 rounded-md transition-smooth shrink-0",
                  isActive(href, exact)
                    ? "text-primary"
                    : "text-muted-foreground",
                )}
                aria-label={label}
              >
                <Icon size={18} />
              </Link>
            ))}
          </div>
          <button
            type="button"
            onClick={() => clear()}
            className="ml-auto p-2 text-muted-foreground hover:text-destructive transition-smooth shrink-0"
            aria-label="Sign out"
          >
            <LogOut size={18} />
          </button>
        </div>

        <main className="flex-1 overflow-auto p-4 sm:p-6 bg-background">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
