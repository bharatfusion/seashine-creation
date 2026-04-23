import { Link } from "@tanstack/react-router";
import { Heart, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiWhatsapp } from "react-icons/si";
import { useSiteSettings } from "../hooks/useBackend";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const { data: settings } = useSiteSettings();

  const brandName = settings?.brandName ?? "Seashine Creation";
  const phone = settings?.phone ?? "9654939307";
  const whatsappNumber = settings?.whatsappNumber ?? "9654939307";
  const email = settings?.email ?? "hello@seashinecreation.com";
  const address = settings?.address ?? "Delhi, India";
  const instagramUrl = settings?.instagramUrl ?? "https://www.instagram.com";
  const facebookUrl = settings?.facebookUrl ?? "";

  const waLink = `https://wa.me/91${whatsappNumber.replace(/\D/g, "")}`;
  const telLink = `tel:+91${phone.replace(/\D/g, "")}`;

  return (
    <footer className="bg-card border-t mt-20">
      {/* Gold accent divider */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-2">
          <Link to="/" className="inline-block mb-3">
            <span className="font-display text-2xl font-semibold text-primary">
              {brandName}
            </span>
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mb-4">
            Handcrafted resin art that preserves your precious memories in
            timeless, wearable pieces. Every creation is made with love and
            care.
          </p>
          <div className="flex items-center gap-3 flex-wrap">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-smooth"
              aria-label="Chat on WhatsApp"
              data-ocid="footer.whatsapp.link"
            >
              <SiWhatsapp size={18} />
              Chat on WhatsApp
            </a>
            {instagramUrl && (
              <>
                <span className="text-border">|</span>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-smooth"
                  aria-label="Follow on Instagram"
                  data-ocid="footer.instagram.link"
                >
                  <Instagram size={18} />
                </a>
              </>
            )}
            {facebookUrl && (
              <>
                <span className="text-border">|</span>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-smooth"
                  aria-label="Follow on Facebook"
                  data-ocid="footer.facebook.link"
                >
                  <SiFacebook size={18} />
                </a>
              </>
            )}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-4 text-base">
            Quick Links
          </h3>
          <ul className="space-y-2.5">
            {[
              { label: "Home", href: "/" },
              { label: "Shop All", href: "/products" },
              { label: "Resin Keychains", href: "/products?category=keychain" },
              {
                label: "Resin Nameplates",
                href: "/products?category=nameplate",
              },
              { label: "Photo Frames", href: "/products?category=photoframe" },
            ].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-smooth teal-underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-4 text-base">
            Contact
          </h3>
          <ul className="space-y-3">
            {phone && (
              <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <Phone size={15} className="mt-0.5 shrink-0 text-primary" />
                <a
                  href={telLink}
                  className="hover:text-primary transition-smooth"
                >
                  +91 {phone}
                </a>
              </li>
            )}
            {whatsappNumber && (
              <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <SiWhatsapp
                  size={15}
                  className="mt-0.5 shrink-0 text-primary"
                />
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-smooth"
                >
                  WhatsApp Orders
                </a>
              </li>
            )}
            {email && (
              <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <Mail size={15} className="mt-0.5 shrink-0 text-primary" />
                <a
                  href={`mailto:${email}`}
                  className="hover:text-primary transition-smooth"
                >
                  {email}
                </a>
              </li>
            )}
            {address && (
              <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <MapPin size={15} className="mt-0.5 shrink-0 text-primary" />
                <span>{address}</span>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>
            © {year} {brandName}. All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            Built with <Heart size={11} className="text-primary fill-primary" />{" "}
            using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-smooth underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
