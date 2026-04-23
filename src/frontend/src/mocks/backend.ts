import type {
  Banner,
  SiteSettings,
  backendInterface,
  HomepageContent,
  Order,
  Product,
  _ImmutableObjectStorageCreateCertificateResult,
  _ImmutableObjectStorageRefillResult,
} from "../backend";
import { UserRole } from "../backend";

const sampleProduct1: Product = {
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
};

const sampleProduct2: Product = {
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
};

const sampleProduct3: Product = {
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
};

const allProducts: Product[] = [sampleProduct1, sampleProduct2, sampleProduct3];

const sampleHomepageContent: HomepageContent = {
  heroTitle: "Turning Memories into Art",
  heroSubtitle:
    "Handcrafted resin art pieces that tell your story. Each creation is unique, made with love and premium materials.",
  featuredProductIds: [1n, 2n, 3n],
  bannerIds: [],
  whyChooseUs: [
    {
      title: "Handmade with Love",
      description:
        "Every piece is individually crafted by skilled artisans ensuring unique, one-of-a-kind creations.",
    },
    {
      title: "Fully Customizable",
      description:
        "Personalize with names, photos, and special messages to create truly meaningful gifts.",
    },
    {
      title: "Premium Quality",
      description:
        "We use only the finest resin, pigments, and embellishments for lasting beauty.",
    },
  ],
};

const sampleSiteSettings: SiteSettings = {
  brandName: "Seashine Creation",
  tagline: "Turning memories into art",
  phone: "9654939307",
  whatsappNumber: "9654939307",
  email: "hello@seashinecreation.com",
  address: "Delhi, India",
  instagramUrl: "https://www.instagram.com",
  facebookUrl: "",
};

const sampleOrder: Order = {
  id: 1n,
  productId: 1n,
  productName: "Ocean Pressed Flower Keychain",
  quantity: 1n,
  totalPrice: 29900n,
  customerName: "Priya Sharma",
  customerPhone: "9876543210",
  customerEmail: "priya@example.com",
  shippingAddress: "123 MG Road, Delhi, 110001",
  customizationName: "Priya",
  customizationText: "With love",
  paymentMethod: "cod",
  paymentStatus: "pending",
  orderStatus: "pending",
  createdAt: BigInt(Date.now()),
};

const sampleBanners: Banner[] = [];

export const mockBackend: backendInterface = {
  assignCallerUserRole: async (_user, _role) => undefined,
  addAdmin: async () => true,
  removeAdmin: async () => true,
  getAdmins: async () => [],
  createOrder: async (_req) => sampleOrder,
  createProduct: async () => 4n,
  deleteProduct: async () => true,
  getCallerUserRole: async () => UserRole.admin,
  getFeaturedProducts: async () => allProducts,
  getHomepageContent: async () => sampleHomepageContent,
  getOrderById: async (_id) => sampleOrder,
  getOrders: async () => [sampleOrder],
  getProductById: async (_id) => sampleProduct1,
  getProducts: async () => allProducts,
  getProductsByCategory: async (_category) => allProducts,
  initProducts: async () => undefined,
  isCallerAdmin: async () => true,
  updateHomepageContent: async (_content) => undefined,
  updateOrderStatus: async () => true,
  updatePaymentStatus: async () => true,
  updateProduct: async () => true,
  getSiteSettings: async () => sampleSiteSettings,
  updateSiteSettings: async () => undefined,
  getBanners: async () => sampleBanners,
  getAllBanners: async () => sampleBanners,
  createBanner: async () => 1n,
  updateBanner: async () => true,
  deleteBanner: async () => true,
  // object-storage stubs
  _immutableObjectStorageBlobsAreLive: async (_hashes) =>
    _hashes.map(() => true),
  _immutableObjectStorageBlobsToDelete: async () => [],
  _immutableObjectStorageConfirmBlobDeletion: async () => undefined,
  _immutableObjectStorageCreateCertificate:
    async (): Promise<_ImmutableObjectStorageCreateCertificateResult> => ({
      method: "mock",
      blob_hash: "",
    }),
  _immutableObjectStorageRefillCashier:
    async (): Promise<_ImmutableObjectStorageRefillResult> => ({
      success: true,
    }),
  _immutableObjectStorageUpdateGatewayPrincipals: async () => undefined,
  _initializeAccessControl: async () => undefined,
};
