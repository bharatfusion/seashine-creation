import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { ImageIcon, ImagePlus, Pencil, Plus, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../../backend";
import type { Banner } from "../../backend";
import {
  useAllBanners,
  useCreateBanner,
  useDeleteBanner,
  useUpdateBanner,
} from "../../hooks/useBackend";

interface BannerForm {
  title: string;
  subtitle: string;
  linkUrl: string;
  isActive: boolean;
  order: string;
}

const EMPTY_FORM: BannerForm = {
  title: "",
  subtitle: "",
  linkUrl: "",
  isActive: true,
  order: "1",
};

export default function AdminBannersPage() {
  const { data: banners, isLoading } = useAllBanners();
  const createBanner = useCreateBanner();
  const updateBanner = useUpdateBanner();
  const deleteBanner = useDeleteBanner();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editBanner, setEditBanner] = useState<Banner | null>(null);
  const [deleteId, setDeleteId] = useState<bigint | null>(null);
  const [form, setForm] = useState<BannerForm>(EMPTY_FORM);
  const [uploadedBlob, setUploadedBlob] = useState<ExternalBlob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function openCreate() {
    setEditBanner(null);
    setForm({ ...EMPTY_FORM, order: String((banners?.length ?? 0) + 1) });
    setUploadedBlob(null);
    setPreviewUrl("");
    setUploadProgress(null);
    setDialogOpen(true);
  }

  function openEdit(b: Banner) {
    setEditBanner(b);
    setForm({
      title: b.title,
      subtitle: b.subtitle,
      linkUrl: b.linkUrl,
      isActive: b.isActive,
      order: Number(b.order).toString(),
    });
    setUploadedBlob(b.imageId);
    setPreviewUrl(b.imageId.getDirectURL());
    setUploadProgress(null);
    setDialogOpen(true);
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    setUploadProgress(0);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) => {
        setUploadProgress(pct);
      });
      setPreviewUrl(URL.createObjectURL(file));
      setUploadedBlob(blob);
    } catch {
      toast.error("Failed to upload image");
    } finally {
      setUploadProgress(null);
    }
  }

  async function handleSave() {
    if (!uploadedBlob) {
      toast.error("Please upload a banner image");
      return;
    }
    try {
      if (editBanner) {
        await updateBanner.mutateAsync({
          ...editBanner,
          title: form.title,
          subtitle: form.subtitle,
          linkUrl: form.linkUrl,
          isActive: form.isActive,
          order: BigInt(Number.parseInt(form.order) || 1),
          imageId: uploadedBlob,
        });
        toast.success("Banner updated");
      } else {
        await createBanner.mutateAsync({
          title: form.title,
          subtitle: form.subtitle,
          imageId: uploadedBlob,
          linkUrl: form.linkUrl,
          isActive: form.isActive,
          order: BigInt(Number.parseInt(form.order) || 1),
        });
        toast.success("Banner created");
      }
      setDialogOpen(false);
    } catch {
      toast.error("Failed to save banner");
    }
  }

  async function handleDelete() {
    if (deleteId === null) return;
    try {
      await deleteBanner.mutateAsync(deleteId);
      toast.success("Banner deleted");
    } catch {
      toast.error("Failed to delete banner");
    }
    setDeleteId(null);
  }

  const isSaving = createBanner.isPending || updateBanner.isPending;

  return (
    <div data-ocid="admin.banners.page">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Banners
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Promotional banners shown at the top of your store
          </p>
        </div>
        <Button
          onClick={openCreate}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
          data-ocid="admin.banners.add.button"
        >
          <Plus size={16} className="mr-2" />
          Add Banner
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {(["s1", "s2", "s3"] as const).map((k) => (
            <Skeleton key={k} className="h-24 w-full rounded-xl" />
          ))}
        </div>
      ) : !banners || banners.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-16 text-center bg-card border border-dashed border-border/80 rounded-xl"
          data-ocid="admin.banners.empty_state"
        >
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <ImageIcon size={24} className="text-primary" />
          </div>
          <h3 className="font-display font-semibold text-foreground mb-1">
            No banners yet
          </h3>
          <p className="text-sm text-muted-foreground mb-4 max-w-xs">
            Add a banner to show a full-width promotional image at the top of
            your homepage.
          </p>
          <Button
            onClick={openCreate}
            variant="outline"
            className="border-primary/40 text-primary hover:bg-primary/5"
            data-ocid="admin.banners.empty_add.button"
          >
            <Plus size={15} className="mr-2" />
            Add Your First Banner
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {banners
            .slice()
            .sort((a, b) => Number(a.order) - Number(b.order))
            .map((b, i) => (
              <div
                key={b.id.toString()}
                className="bg-card border border-border/60 rounded-xl overflow-hidden flex gap-0"
                data-ocid={`admin.banners.item.${i + 1}`}
              >
                <div className="w-32 h-20 shrink-0 bg-muted">
                  {b.imageId ? (
                    <img
                      src={b.imageId.getDirectURL()}
                      alt={b.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                      <ImagePlus size={20} />
                    </div>
                  )}
                </div>
                <div className="flex-1 p-3 min-w-0 flex items-center gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-display font-semibold text-sm text-foreground truncate">
                        {b.title || "(No title)"}
                      </p>
                      <Badge
                        className={`text-xs border-0 shrink-0 ${
                          b.isActive
                            ? "bg-primary/10 text-primary"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {b.isActive ? "Active" : "Hidden"}
                      </Badge>
                    </div>
                    {b.subtitle && (
                      <p className="text-xs text-muted-foreground mt-0.5 truncate">
                        {b.subtitle}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground/60 mt-0.5">
                      Order: {Number(b.order)}
                      {b.linkUrl && ` · ${b.linkUrl}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => openEdit(b)}
                      className="h-8 w-8 text-muted-foreground hover:text-primary"
                      data-ocid={`admin.banners.edit_button.${i + 1}`}
                      aria-label="Edit banner"
                    >
                      <Pencil size={15} />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => setDeleteId(b.id)}
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      data-ocid={`admin.banners.delete_button.${i + 1}`}
                      aria-label="Delete banner"
                    >
                      <Trash2 size={15} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Create / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          className="sm:max-w-md max-h-[90vh] overflow-y-auto"
          data-ocid="admin.banners.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">
              {editBanner ? "Edit Banner" : "Add New Banner"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            {/* Image upload */}
            <div className="space-y-2">
              <Label>Banner Image *</Label>
              <p className="text-xs text-muted-foreground">
                Recommended size: 1400×500 px. Wide landscape images work best.
              </p>
              {previewUrl && (
                <div className="w-full h-28 rounded-lg overflow-hidden bg-muted border border-border/60">
                  <img
                    src={previewUrl}
                    alt="Banner preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              {uploadProgress !== null && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Progress value={uploadProgress} className="flex-1 h-1.5" />
                  <span className="shrink-0">{uploadProgress}%</span>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadProgress !== null}
                className="border-primary/40 text-primary hover:bg-primary/5"
                data-ocid="admin.banners.image.upload_button"
              >
                <ImagePlus size={14} className="mr-2" />
                {previewUrl ? "Change Image" : "Upload Image"}
              </Button>
            </div>

            <div className="space-y-1.5">
              <Label>Banner Title</Label>
              <Input
                value={form.title}
                onChange={(e) =>
                  setForm((f) => ({ ...f, title: e.target.value }))
                }
                placeholder="e.g. New Collection — Resin Keychains"
                data-ocid="admin.banners.title.input"
              />
            </div>

            <div className="space-y-1.5">
              <Label>Subtitle / Caption</Label>
              <Input
                value={form.subtitle}
                onChange={(e) =>
                  setForm((f) => ({ ...f, subtitle: e.target.value }))
                }
                placeholder="e.g. Handcrafted with love, starting ₹299"
                data-ocid="admin.banners.subtitle.input"
              />
            </div>

            <div className="space-y-1.5">
              <Label>Link URL (optional)</Label>
              <Input
                value={form.linkUrl}
                onChange={(e) =>
                  setForm((f) => ({ ...f, linkUrl: e.target.value }))
                }
                placeholder="e.g. /products or https://..."
                data-ocid="admin.banners.link.input"
              />
              <p className="text-xs text-muted-foreground">
                When clicked, the banner will navigate to this URL.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Display Order</Label>
                <Input
                  type="number"
                  min="1"
                  value={form.order}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, order: e.target.value }))
                  }
                  placeholder="1"
                  data-ocid="admin.banners.order.input"
                />
                <p className="text-xs text-muted-foreground">
                  Lower = shown first
                </p>
              </div>
              <div className="space-y-1.5">
                <Label>Visibility</Label>
                <div className="flex items-center gap-2 mt-2">
                  <Switch
                    checked={form.isActive}
                    onCheckedChange={(v) =>
                      setForm((f) => ({ ...f, isActive: v }))
                    }
                    data-ocid="admin.banners.active.switch"
                  />
                  <span className="text-sm text-foreground">
                    {form.isActive ? "Visible" : "Hidden"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDialogOpen(false)}
              data-ocid="admin.banners.dialog.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSave}
              disabled={isSaving || uploadProgress !== null || !uploadedBlob}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              data-ocid="admin.banners.dialog.save_button"
            >
              {isSaving ? "Saving…" : "Save Banner"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete confirm */}
      <AlertDialog
        open={deleteId !== null}
        onOpenChange={(v) => !v && setDeleteId(null)}
      >
        <AlertDialogContent data-ocid="admin.banners.delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete banner?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove the banner from your store. This
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="admin.banners.delete.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
              data-ocid="admin.banners.delete.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
