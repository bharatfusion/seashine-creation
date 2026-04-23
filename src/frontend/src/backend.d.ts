import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface WhyChooseUsItem {
    title: string;
    description: string;
}
export type Timestamp = bigint;
export type PaymentMethod = string;
export interface Order {
    id: bigint;
    customerName: string;
    paymentStatus: PaymentStatus;
    paymentMethod: PaymentMethod;
    customizationImageId?: ExternalBlob;
    customerPhone: string;
    orderStatus: OrderStatus;
    createdAt: Timestamp;
    customizationName: string;
    customizationText: string;
    productId: bigint;
    productName: string;
    quantity: bigint;
    shippingAddress: string;
    totalPrice: bigint;
    customerEmail: string;
}
export interface Banner {
    id: bigint;
    title: string;
    linkUrl: string;
    order: bigint;
    createdAt: bigint;
    isActive: boolean;
    imageId: ExternalBlob;
    subtitle: string;
}
export interface SiteSettings {
    tagline: string;
    instagramUrl: string;
    email: string;
    whatsappNumber: string;
    address: string;
    brandName: string;
    phone: string;
    facebookUrl: string;
    logoImageId?: ExternalBlob;
}
export type OrderStatus = string;
export interface HomepageContent {
    whyChooseUs: Array<WhyChooseUsItem>;
    featuredProductIds: Array<bigint>;
    heroSubtitle: string;
    bannerIds: Array<bigint>;
    heroTitle: string;
}
export type PaymentStatus = string;
export interface CreateOrderRequest {
    customerName: string;
    paymentMethod: PaymentMethod;
    customizationImageId?: ExternalBlob;
    customerPhone: string;
    customizationName: string;
    customizationText: string;
    productId: bigint;
    productName: string;
    quantity: bigint;
    shippingAddress: string;
    totalPrice: bigint;
    customerEmail: string;
}
export interface Product {
    id: bigint;
    name: string;
    createdAt: Timestamp;
    description: string;
    discountPercent: bigint;
    isActive: boolean;
    isFeatured: boolean;
    category: Category;
    basePrice: bigint;
    images: Array<ExternalBlob>;
}
export type Category = string;
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAdmin(principalText: string): Promise<boolean>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createBanner(title: string, subtitle: string, imageId: ExternalBlob, linkUrl: string, isActive: boolean, order: bigint): Promise<bigint>;
    createOrder(req: CreateOrderRequest): Promise<Order>;
    createProduct(name: string, description: string, category: Category, basePrice: bigint, discountPercent: bigint, images: Array<ExternalBlob>, isActive: boolean, isFeatured: boolean): Promise<bigint>;
    deleteBanner(id: bigint): Promise<boolean>;
    deleteProduct(id: bigint): Promise<boolean>;
    getAdmins(): Promise<Array<string>>;
    getAllBanners(): Promise<Array<Banner>>;
    getBanners(): Promise<Array<Banner>>;
    getCallerUserRole(): Promise<UserRole>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getHomepageContent(): Promise<HomepageContent>;
    getOrderById(id: bigint): Promise<Order | null>;
    getOrders(): Promise<Array<Order>>;
    getProductById(id: bigint): Promise<Product | null>;
    getProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    getSiteSettings(): Promise<SiteSettings>;
    initProducts(): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    removeAdmin(principalText: string): Promise<boolean>;
    updateBanner(banner: Banner): Promise<boolean>;
    updateHomepageContent(content: HomepageContent): Promise<void>;
    updateOrderStatus(id: bigint, status: OrderStatus): Promise<boolean>;
    updatePaymentStatus(id: bigint, status: PaymentStatus): Promise<boolean>;
    updateProduct(product: Product): Promise<boolean>;
    updateSiteSettings(settings: SiteSettings): Promise<void>;
}
