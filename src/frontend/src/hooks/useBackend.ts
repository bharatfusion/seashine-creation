import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Banner, SiteSettings } from "../backend";
import type {
  Category,
  CreateOrderRequest,
  HomepageContent,
  Order,
  OrderStatus,
  PaymentStatus,
  Product,
} from "../types";

function useBackendActor() {
  return useActor(createActor);
}

/* ── Query Hooks ─────────────────────────────────────────── */

export function useProducts() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProducts() as Promise<Product[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60,
  });
}

export function useProduct(id: bigint | undefined) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Product | null>({
    queryKey: ["product", id?.toString()],
    queryFn: async () => {
      if (!actor || id === undefined) return null;
      return actor.getProductById(id) as Promise<Product | null>;
    },
    enabled: !!actor && !isFetching && id !== undefined,
    staleTime: 1000 * 60,
  });
}

export function useProductsByCategory(category: Category | undefined) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Product[]>({
    queryKey: ["products", "category", category],
    queryFn: async () => {
      if (!actor || !category) return [];
      return actor.getProductsByCategory(category) as Promise<Product[]>;
    },
    enabled: !!actor && !isFetching && !!category,
    staleTime: 1000 * 60,
  });
}

export function useFeaturedProducts() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Product[]>({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedProducts() as Promise<Product[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60,
  });
}

export function useHomepageContent() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<HomepageContent>({
    queryKey: ["homepage"],
    queryFn: async () => {
      if (!actor) {
        return {
          featuredProductIds: [],
          heroTitle: "Seashine Creation",
          heroSubtitle: "Turning memories into art",
          whyChooseUs: [],
          bannerIds: [],
        };
      }
      return actor.getHomepageContent() as Promise<HomepageContent>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
  });
}

export function useOrders() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Order[]>({
    queryKey: ["orders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getOrders() as Promise<Order[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

/* ── Mutation Hooks ──────────────────────────────────────── */

export function useCreateOrder() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateOrderRequest) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createOrder(req) as Promise<Order>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}

export function useCreateProduct() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      name: string;
      description: string;
      category: Category;
      basePrice: bigint;
      discountPercent: bigint;
      images: import("../backend").ExternalBlob[];
      isActive: boolean;
      isFeatured: boolean;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createProduct(
        p.name,
        p.description,
        p.category,
        p.basePrice,
        p.discountPercent,
        p.images,
        p.isActive,
        p.isFeatured,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useUpdateProduct() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (product: Product) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateProduct(product);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useDeleteProduct() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteProduct(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useUpdateOrderStatus() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: bigint; status: OrderStatus }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateOrderStatus(id, status);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}

export function useUpdatePaymentStatus() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: { id: bigint; status: PaymentStatus }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updatePaymentStatus(id, status);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}

export function useUpdateHomepageContent() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (content: HomepageContent) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateHomepageContent(content);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["homepage"] });
    },
  });
}

/* ── Site Settings ────────────────────────────────────────── */

const SETTINGS_DEFAULTS: SiteSettings = {
  brandName: "Seashine Creation",
  tagline: "Turning memories into art",
  phone: "9654939307",
  whatsappNumber: "9654939307",
  email: "hello@seashinecreation.com",
  address: "Delhi, India",
  instagramUrl: "https://www.instagram.com",
  facebookUrl: "",
};

export function useSiteSettings() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<SiteSettings>({
    queryKey: ["siteSettings"],
    queryFn: async () => {
      if (!actor) return SETTINGS_DEFAULTS;
      const s = await actor.getSiteSettings();
      // Merge with defaults so empty strings fall back gracefully
      return {
        brandName: s.brandName || SETTINGS_DEFAULTS.brandName,
        tagline: s.tagline || SETTINGS_DEFAULTS.tagline,
        phone: s.phone || SETTINGS_DEFAULTS.phone,
        whatsappNumber: s.whatsappNumber || SETTINGS_DEFAULTS.whatsappNumber,
        email: s.email || SETTINGS_DEFAULTS.email,
        address: s.address || SETTINGS_DEFAULTS.address,
        instagramUrl: s.instagramUrl || SETTINGS_DEFAULTS.instagramUrl,
        facebookUrl: s.facebookUrl || SETTINGS_DEFAULTS.facebookUrl,
        logoImageId: s.logoImageId,
      };
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 10,
  });
}

export function useUpdateSiteSettings() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (settings: SiteSettings) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateSiteSettings(settings);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["siteSettings"] });
    },
  });
}

/* ── Banners ──────────────────────────────────────────────── */

export function useBanners() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Banner[]>({
    queryKey: ["banners"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBanners();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
  });
}

export function useAllBanners() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Banner[]>({
    queryKey: ["banners", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBanners();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateBanner() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (b: {
      title: string;
      subtitle: string;
      imageId: import("../backend").ExternalBlob;
      linkUrl: string;
      isActive: boolean;
      order: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createBanner(
        b.title,
        b.subtitle,
        b.imageId,
        b.linkUrl,
        b.isActive,
        b.order,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["banners"] });
    },
  });
}

export function useUpdateBanner() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (banner: Banner) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateBanner(banner);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["banners"] });
    },
  });
}

export function useDeleteBanner() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteBanner(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["banners"] });
    },
  });
}

/* ── Admins ───────────────────────────────────────────────── */

export function useAdmins() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<string[]>({
    queryKey: ["admins"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAdmins();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddAdmin() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (principalText: string) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addAdmin(principalText);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admins"] });
    },
  });
}

export function useRemoveAdmin() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (principalText: string) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.removeAdmin(principalText);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admins"] });
    },
  });
}
