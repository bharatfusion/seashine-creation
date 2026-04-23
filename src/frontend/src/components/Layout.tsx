import { SiWhatsapp } from "react-icons/si";
import Footer from "./Footer";
import Header from "./Header";

interface LayoutProps {
  children: React.ReactNode;
  /** Optionally hide footer (e.g., in admin) */
  hideFooter?: boolean;
}

const WHATSAPP_NUMBER = "919654939307";

export default function Layout({ children, hideFooter = false }: LayoutProps) {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi! I'd like to place a custom order.")}`;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">{children}</main>

      {!hideFooter && <Footer />}

      {/* WhatsApp floating button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
        className="fixed bottom-6 right-5 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-primary shadow-elevated hover:scale-110 hover:shadow-card-hover transition-smooth group"
        data-ocid="whatsapp_float.button"
      >
        <SiWhatsapp size={26} className="text-white" />
        {/* Tooltip */}
        <span className="absolute right-full mr-3 whitespace-nowrap bg-foreground text-background text-xs font-medium px-2.5 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none">
          Order on WhatsApp
        </span>
      </a>
    </div>
  );
}
