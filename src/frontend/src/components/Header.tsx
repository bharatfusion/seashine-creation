import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSiteSettings } from "../hooks/useBackend";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
];

const CATEGORIES = [
  { label: "Resin Keychains", href: "/products?category=keychain" },
  { label: "Resin Nameplates", href: "/products?category=nameplate" },
  { label: "Resin Photo Frames", href: "/products?category=photoframe" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data: settings } = useSiteSettings();
  const brandName = settings?.brandName ?? "Seashine Creation";
  const tagline = settings?.tagline ?? "Turning memories into art";
  const logoUrl = settings?.logoImageId?.getDirectURL?.();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setCategoryOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-card transition-smooth",
        scrolled ? "border-b shadow-subtle" : "border-b border-transparent",
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group"
          data-ocid="header.logo.link"
        >
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={brandName}
              className="h-9 w-auto object-contain group-hover:opacity-85 transition-smooth"
            />
          ) : (
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg sm:text-xl font-semibold text-primary tracking-wide group-hover:opacity-80 transition-smooth">
                {brandName}
              </span>
              <span className="text-[10px] font-body text-muted-foreground tracking-widest uppercase">
                {tagline}
              </span>
            </div>
          )}
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden md:flex items-center gap-6"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="teal-underline text-sm font-medium text-foreground hover:text-primary transition-smooth"
              data-ocid={`header.nav.${link.label.toLowerCase()}.link`}
            >
              {link.label}
            </Link>
          ))}

          {/* Categories dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setCategoryOpen((v) => !v)}
              className="teal-underline flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-smooth"
              aria-expanded={categoryOpen}
              data-ocid="header.nav.categories.toggle"
            >
              Categories
              <ChevronDown
                size={14}
                className={cn(
                  "transition-smooth",
                  categoryOpen && "rotate-180",
                )}
              />
            </button>
            {categoryOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 bg-card border rounded-lg shadow-elevated py-2 animate-fade-in">
                {CATEGORIES.map((cat) => (
                  <a
                    key={cat.href}
                    href={cat.href}
                    onClick={() => setCategoryOpen(false)}
                    className="block px-4 py-2.5 text-sm text-foreground hover:bg-primary/5 hover:text-primary transition-smooth"
                    data-ocid={`header.category.${cat.label.toLowerCase().replace(/\s/g, "_")}.link`}
                  >
                    {cat.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <Button
            asChild
            size="sm"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-5"
            data-ocid="header.shop_now.button"
          >
            <Link to="/products">Shop Now</Link>
          </Button>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md hover:bg-muted transition-smooth"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          data-ocid="header.mobile_menu.toggle"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-card border-t animate-slide-up">
          <nav
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 px-2 text-sm font-medium text-foreground hover:text-primary border-b border-border last:border-0 transition-smooth"
                data-ocid={`header.mobile.nav.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </Link>
            ))}
            <div className="py-1 border-b border-border">
              <p className="px-2 py-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Categories
              </p>
              {CATEGORIES.map((cat) => (
                <a
                  key={cat.href}
                  href={cat.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2.5 px-4 text-sm text-foreground hover:text-primary transition-smooth"
                  data-ocid="header.mobile.category.link"
                >
                  {cat.label}
                </a>
              ))}
            </div>
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="block py-3 px-2 text-xs text-muted-foreground hover:text-primary transition-smooth"
              data-ocid="header.mobile.admin.link"
            >
              Admin Panel
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
