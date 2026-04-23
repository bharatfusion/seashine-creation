import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AtSign,
  Building2,
  Facebook,
  Globe,
  ImagePlus,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Settings,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../../backend";
import type { SiteSettings } from "../../backend";
import { useSiteSettings, useUpdateSiteSettings } from "../../hooks/useBackend";

export default function AdminSettingsPage() {
  const { data: settings, isLoading } = useSiteSettings();
  const updateSettings = useUpdateSiteSettings();

  const [form, setForm] = useState<Omit<SiteSettings, "logoImageId">>({
    brandName: "Seashine Creation",
    tagline: "Turning memories into art",
    phone: "",
    email: "",
    address: "",
    whatsappNumber: "",
    instagramUrl: "",
    facebookUrl: "",
  });
  const [logoBlob, setLogoBlob] = useState<ExternalBlob | undefined>(undefined);
  const [logoPreview, setLogoPreview] = useState<string>("");
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (settings) {
      setForm({
        brandName: settings.brandName,
        tagline: settings.tagline,
        phone: settings.phone,
        email: settings.email,
        address: settings.address,
        whatsappNumber: settings.whatsappNumber,
        instagramUrl: settings.instagramUrl,
        facebookUrl: settings.facebookUrl,
      });
      if (settings.logoImageId) {
        setLogoBlob(settings.logoImageId);
        setLogoPreview(settings.logoImageId.getDirectURL());
      }
    }
  }, [settings]);

  async function handleLogoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    setUploadProgress(0);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) => {
        setUploadProgress(pct);
      });
      setLogoPreview(URL.createObjectURL(file));
      setLogoBlob(blob);
    } catch {
      toast.error("Failed to upload logo");
    } finally {
      setUploadProgress(null);
    }
  }

  function removeLogo() {
    if (logoPreview.startsWith("blob:")) URL.revokeObjectURL(logoPreview);
    setLogoBlob(undefined);
    setLogoPreview("");
  }

  async function handleSave() {
    try {
      await updateSettings.mutateAsync({
        ...form,
        logoImageId: logoBlob,
      });
      toast.success("Settings saved successfully!");
    } catch {
      toast.error("Failed to save settings");
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-2xl space-y-4">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  function field(
    id: keyof typeof form,
    label: string,
    placeholder: string,
    icon: React.ReactNode,
    ocid: string,
    type = "text",
  ) {
    return (
      <div className="space-y-1.5">
        <Label htmlFor={id}>{label}</Label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {icon}
          </span>
          <Input
            id={id}
            type={type}
            value={form[id]}
            onChange={(e) => setForm((f) => ({ ...f, [id]: e.target.value }))}
            placeholder={placeholder}
            className="pl-9"
            data-ocid={ocid}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl" data-ocid="admin.settings.page">
      <div className="flex items-center gap-2 mb-6">
        <Settings size={20} className="text-primary" />
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Store Settings
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Update your brand identity, contact info, and social links
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Brand section */}
        <section
          className="bg-card border border-border/60 rounded-xl p-5 space-y-4"
          data-ocid="admin.settings.brand.section"
        >
          <div className="flex items-center gap-2">
            <Building2 size={16} className="text-primary" />
            <h2 className="font-display font-semibold text-foreground">
              Brand Identity
            </h2>
          </div>

          {/* Logo upload */}
          <div className="space-y-2">
            <Label>Store Logo</Label>
            <p className="text-xs text-muted-foreground">
              Upload your logo (PNG or SVG with transparent background
              recommended).
            </p>
            <div className="flex items-center gap-3">
              {logoPreview ? (
                <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-border/60 bg-muted group">
                  <img
                    src={logoPreview}
                    alt="Logo preview"
                    className="w-full h-full object-contain p-1"
                  />
                  <button
                    type="button"
                    onClick={removeLogo}
                    className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth"
                    aria-label="Remove logo"
                    data-ocid="admin.settings.logo.delete_button"
                  >
                    <X size={10} />
                  </button>
                </div>
              ) : (
                <div className="w-16 h-16 rounded-lg border-2 border-dashed border-border/60 flex items-center justify-center text-muted-foreground">
                  <ImagePlus size={20} />
                </div>
              )}
              <div className="flex-1 space-y-1">
                {uploadProgress !== null && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Progress value={uploadProgress} className="flex-1 h-1.5" />
                    <span>{uploadProgress}%</span>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleLogoChange}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadProgress !== null}
                  className="border-primary/40 text-primary hover:bg-primary/5"
                  data-ocid="admin.settings.logo.upload_button"
                >
                  <ImagePlus size={13} className="mr-1.5" />
                  {logoPreview ? "Change Logo" : "Upload Logo"}
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="brandName">Brand Name *</Label>
            <Input
              id="brandName"
              value={form.brandName}
              onChange={(e) =>
                setForm((f) => ({ ...f, brandName: e.target.value }))
              }
              placeholder="Seashine Creation"
              data-ocid="admin.settings.brand_name.input"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="tagline">Tagline</Label>
            <Input
              id="tagline"
              value={form.tagline}
              onChange={(e) =>
                setForm((f) => ({ ...f, tagline: e.target.value }))
              }
              placeholder="Turning memories into art"
              data-ocid="admin.settings.tagline.input"
            />
          </div>
        </section>

        {/* Contact section */}
        <section
          className="bg-card border border-border/60 rounded-xl p-5 space-y-4"
          data-ocid="admin.settings.contact.section"
        >
          <div className="flex items-center gap-2">
            <Phone size={16} className="text-primary" />
            <h2 className="font-display font-semibold text-foreground">
              Contact Details
            </h2>
          </div>
          <p className="text-xs text-muted-foreground -mt-2">
            This information appears in your store's footer and contact page.
          </p>

          {field(
            "phone",
            "Phone Number",
            "e.g. 9654939307",
            <Phone size={14} />,
            "admin.settings.phone.input",
            "tel",
          )}
          {field(
            "email",
            "Email Address",
            "e.g. hello@seashinecreation.com",
            <AtSign size={14} />,
            "admin.settings.email.input",
            "email",
          )}
          {field(
            "address",
            "Business Address",
            "e.g. Delhi, India",
            <MapPin size={14} />,
            "admin.settings.address.input",
          )}

          <Separator />

          <div className="space-y-1.5">
            <Label htmlFor="whatsappNumber">WhatsApp Number</Label>
            <p className="text-xs text-muted-foreground">
              Used for the "Order on WhatsApp" button on product pages.
            </p>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <MessageCircle size={14} />
              </span>
              <Input
                id="whatsappNumber"
                value={form.whatsappNumber}
                onChange={(e) =>
                  setForm((f) => ({ ...f, whatsappNumber: e.target.value }))
                }
                placeholder="10-digit number, e.g. 9654939307"
                className="pl-9"
                data-ocid="admin.settings.whatsapp.input"
              />
            </div>
          </div>
        </section>

        {/* Social section */}
        <section
          className="bg-card border border-border/60 rounded-xl p-5 space-y-4"
          data-ocid="admin.settings.social.section"
        >
          <div className="flex items-center gap-2">
            <Globe size={16} className="text-primary" />
            <h2 className="font-display font-semibold text-foreground">
              Social Media
            </h2>
          </div>
          <p className="text-xs text-muted-foreground -mt-2">
            Add your social media profile URLs to show them in the footer.
          </p>

          <div className="space-y-1.5">
            <Label htmlFor="instagramUrl">Instagram URL</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <Instagram size={14} />
              </span>
              <Input
                id="instagramUrl"
                value={form.instagramUrl}
                onChange={(e) =>
                  setForm((f) => ({ ...f, instagramUrl: e.target.value }))
                }
                placeholder="https://instagram.com/seashinecreation"
                className="pl-9"
                data-ocid="admin.settings.instagram.input"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="facebookUrl">Facebook URL</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <Facebook size={14} />
              </span>
              <Input
                id="facebookUrl"
                value={form.facebookUrl}
                onChange={(e) =>
                  setForm((f) => ({ ...f, facebookUrl: e.target.value }))
                }
                placeholder="https://facebook.com/seashinecreation"
                className="pl-9"
                data-ocid="admin.settings.facebook.input"
              />
            </div>
          </div>
        </section>

        <Button
          type="button"
          size="lg"
          onClick={handleSave}
          disabled={updateSettings.isPending || uploadProgress !== null}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold w-full sm:w-auto"
          data-ocid="admin.settings.save.button"
        >
          {updateSettings.isPending ? "Saving…" : "Save Settings"}
        </Button>
      </div>
    </div>
  );
}
