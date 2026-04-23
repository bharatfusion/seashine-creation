import type { ExternalBlob } from "./backend";

export type Category = "keychain" | "nameplate" | "photoframe";
export type PaymentMethod = "cod" | "razorpay";
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";
export type PaymentStatus = "pending" | "paid" | "refunded";

export interface Product {
  id: bigint;
  name: string;
  description: string;
  category: Category;
  basePrice: bigint;
  discountPercent: bigint;
  images: ExternalBlob[];
  isActive: boolean;
  isFeatured: boolean;
  createdAt: bigint;
}

export interface Order {
  id: bigint;
  productId: bigint;
  productName: string;
  quantity: bigint;
  totalPrice: bigint;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  shippingAddress: string;
  customizationName: string;
  customizationText: string;
  customizationImageId?: ExternalBlob;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  createdAt: bigint;
}

export interface CreateOrderRequest {
  productId: bigint;
  productName: string;
  quantity: bigint;
  totalPrice: bigint;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  shippingAddress: string;
  customizationName: string;
  customizationText: string;
  customizationImageId?: ExternalBlob;
  paymentMethod: PaymentMethod;
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
}

export interface HomepageContent {
  featuredProductIds: bigint[];
  heroTitle: string;
  heroSubtitle: string;
  whyChooseUs: WhyChooseUsItem[];
  bannerIds: bigint[];
}

export const CATEGORY_LABELS: Record<string, string> = {
  keychain: "Resin Keychains",
  nameplate: "Resin Nameplates",
  photoframe: "Resin Photo Frames",
};

export const ORDER_STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const PAYMENT_STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  paid: "Paid",
  refunded: "Refunded",
};

/* Sample/fallback products for display when backend returns empty */
export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 1n,
    name: "Ocean Pressed Flower Keychain",
    description:
      "Handcrafted teal resin keychain with preserved white flowers and gold leaf. Each piece is unique, made with love.",
    category: "keychain",
    basePrice: 29900n,
    discountPercent: 0n,
    images: [],
    isActive: true,
    isFeatured: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: 2n,
    name: "Personalised Resin Nameplate",
    description:
      "Custom name in premium gold lettering set in vibrant teal resin. Perfect for home, office, or as a gift.",
    category: "nameplate",
    basePrice: 79900n,
    discountPercent: 10n,
    images: [],
    isActive: true,
    isFeatured: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: 3n,
    name: "Memory Photo Frame",
    description:
      "Preserve your favourite photograph in a beautiful handcrafted resin frame with floral and gold accents.",
    category: "photoframe",
    basePrice: 99900n,
    discountPercent: 5n,
    images: [],
    isActive: true,
    isFeatured: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: 4n,
    name: "Galaxy Resin Keychain",
    description:
      "Deep blue-purple galaxy swirls with shimmer powder. A pocket-sized piece of the cosmos.",
    category: "keychain",
    basePrice: 34900n,
    discountPercent: 0n,
    images: [],
    isActive: true,
    isFeatured: false,
    createdAt: BigInt(Date.now()),
  },
  {
    id: 5n,
    name: "Duo Name Nameplate",
    description:
      "Two names beautifully arranged in a wide resin nameplate, ideal for couples or siblings.",
    category: "nameplate",
    basePrice: 119900n,
    discountPercent: 8n,
    images: [],
    isActive: true,
    isFeatured: false,
    createdAt: BigInt(Date.now()),
  },
  {
    id: 6n,
    name: "Floral Collage Frame",
    description:
      "Multi-photo frame with dried botanicals and teal resin. Holds three 4×6 photos.",
    category: "photoframe",
    basePrice: 134900n,
    discountPercent: 0n,
    images: [],
    isActive: true,
    isFeatured: false,
    createdAt: BigInt(Date.now()),
  },
];

export type { SiteSettings, Banner } from "./backend";

export const SAMPLE_PRODUCT_IMAGES: Record<string, string> = {
  keychain: "/assets/generated/product-keychain.dim_600x600.jpg",
  nameplate: "/assets/generated/product-nameplate.dim_600x600.jpg",
  photoframe: "/assets/generated/product-photoframe.dim_600x600.jpg",
};
