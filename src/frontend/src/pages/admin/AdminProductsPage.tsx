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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { formatPrice, getCategoryLabel } from "@/lib/utils";
import { ImagePlus, Pencil, Plus, Trash2, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../../backend";
import {
  useCreateProduct,
  useDeleteProduct,
  useProducts,
  useUpdateProduct,
} from "../../hooks/useBackend";
import { SAMPLE_PRODUCTS, SAMPLE_PRODUCT_IMAGES } from "../../types";
import type { Category, Product } from "../../types";

const CATEGORIES: Category[] = ["keychain", "nameplate", "photoframe"];

const EMPTY_FORM = {
  name: "",
  description: "",
  category: "keychain" as Category,
  basePrice: "",
  discountPercent: "0",
  isActive: true,
  isFeatured: false,
};

interface UploadedImage {
  blob: ExternalBlob;
  previewUrl: string;
  filename: string;
}

interface UploadingImage {
  filename: string;
  progress: number;
  id: string;
}

export default function AdminProductsPage() {
  const { data: products, isLoading } = useProducts();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [deleteId, setDeleteId] = useState<bigint | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [uploadingImages, setUploadingImages] = useState<UploadingImage[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const displayProducts =
    products && products.length > 0 ? products : SAMPLE_PRODUCTS;

  function openCreate() {
    setEditProduct(null);
    setForm(EMPTY_FORM);
    setUploadedImages([]);
    setUploadingImages([]);
    setDialogOpen(true);
  }

  function openEdit(p: Product) {
    setEditProduct(p);
    setForm({
      name: p.name,
      description: p.description,
      category: p.category as Category,
      basePrice: (Number(p.basePrice) / 100).toString(),
      discountPercent: Number(p.discountPercent).toString(),
      isActive: p.isActive,
      isFeatured: p.isFeatured,
    });
    // Pre-populate existing images as uploaded
    const existing: UploadedImage[] = p.images.map((blob, idx) => ({
      blob,
      previewUrl: blob.getDirectURL(),
      filename: `image-${idx + 1}`,
    }));
    setUploadedImages(existing);
    setUploadingImages([]);
    setDialogOpen(true);
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    e.target.value = "";

    for (const file of files) {
      const uploadId = `${file.name}-${Date.now()}`;
      setUploadingImages((prev) => [
        ...prev,
        { filename: file.name, progress: 0, id: uploadId },
      ]);

      try {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) => {
          setUploadingImages((prev) =>
            prev.map((u) => (u.id === uploadId ? { ...u, progress: pct } : u)),
          );
        });

        const previewUrl = URL.createObjectURL(file);
        setUploadedImages((prev) => [
          ...prev,
          { blob, previewUrl, filename: file.name },
        ]);
      } catch {
        toast.error(`Failed to upload ${file.name}`);
      } finally {
        setUploadingImages((prev) => prev.filter((u) => u.id !== uploadId));
      }
    }
  }

  function removeImage(idx: number) {
    setUploadedImages((prev) => {
      const removed = prev[idx];
      if (removed.previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(removed.previewUrl);
      }
      return prev.filter((_, i) => i !== idx);
    });
  }

  async function handleSave() {
    const basePrice = BigInt(
      Math.round(Number.parseFloat(form.basePrice) * 100),
    );
    const discountPercent = BigInt(Number.parseInt(form.discountPercent) || 0);
    try {
      if (editProduct) {
        await updateProduct.mutateAsync({
          ...editProduct,
          name: form.name,
          description: form.description,
          category: form.category,
          basePrice,
          discountPercent,
          images: uploadedImages.map((u) => u.blob),
          isActive: form.isActive,
          isFeatured: form.isFeatured,
        });
        toast.success("Product updated");
      } else {
        await createProduct.mutateAsync({
          name: form.name,
          description: form.description,
          category: form.category,
          basePrice,
          discountPercent,
          images: uploadedImages.map((u) => u.blob),
          isActive: form.isActive,
          isFeatured: form.isFeatured,
        });
        toast.success("Product created");
      }
      setDialogOpen(false);
    } catch {
      toast.error("Failed to save product");
    }
  }

  async function handleDelete() {
    if (deleteId === null) return;
    try {
      await deleteProduct.mutateAsync(deleteId);
      toast.success("Product deleted");
    } catch {
      toast.error("Failed to delete product");
    }
    setDeleteId(null);
  }

  const isSaving = createProduct.isPending || updateProduct.isPending;

  return (
    <div data-ocid="admin.products.page">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Products
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {displayProducts.length} products
          </p>
        </div>
        <Button
          onClick={openCreate}
          className="bg-primary hover:bg-primary/90 text-primary-foreground"
          data-ocid="admin.products.add.button"
        >
          <Plus size={16} className="mr-2" />
          Add Product
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"] as const).map((k) => (
            <Skeleton key={k} className="h-40 w-full rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayProducts.map((p, i) => {
            const img =
              p.images[0]?.getDirectURL() ?? SAMPLE_PRODUCT_IMAGES[p.category];
            return (
              <div
                key={p.id.toString()}
                className="bg-card border border-border/60 rounded-xl overflow-hidden flex gap-0"
                data-ocid={`admin.products.item.${i + 1}`}
              >
                <div className="w-24 h-24 shrink-0 bg-muted self-stretch">
                  {img ? (
                    <img
                      src={img}
                      alt={p.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                      <ImagePlus size={20} />
                    </div>
                  )}
                </div>
                <div className="flex-1 p-3 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-sm text-foreground truncate">
                        {p.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {getCategoryLabel(p.category)}
                      </p>
                      <p className="text-primary font-semibold text-sm mt-1">
                        {formatPrice(p.basePrice)}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <Badge
                        variant={p.isActive ? "default" : "secondary"}
                        className={
                          p.isActive
                            ? "bg-primary/10 text-primary border-0 text-xs"
                            : "text-xs"
                        }
                      >
                        {p.isActive ? "Active" : "Hidden"}
                      </Badge>
                      {p.isFeatured && (
                        <Badge className="bg-accent/20 text-foreground border-0 text-xs">
                          Featured
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 mt-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => openEdit(p)}
                      className="h-7 w-7 text-muted-foreground hover:text-primary"
                      data-ocid={`admin.products.edit_button.${i + 1}`}
                      aria-label="Edit product"
                    >
                      <Pencil size={14} />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => setDeleteId(p.id)}
                      className="h-7 w-7 text-muted-foreground hover:text-destructive"
                      data-ocid={`admin.products.delete_button.${i + 1}`}
                      aria-label="Delete product"
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          className="sm:max-w-lg max-h-[90vh] overflow-y-auto"
          data-ocid="admin.products.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">
              {editProduct ? "Edit Product" : "Add New Product"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <Label>Product Name *</Label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="e.g. Ocean Keychain"
                data-ocid="admin.products.name.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Description</Label>
              <Textarea
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                rows={2}
                placeholder="Describe this product — materials, size, customization options, care instructions…"
                data-ocid="admin.products.description.textarea"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, category: v as Category }))
                  }
                >
                  <SelectTrigger data-ocid="admin.products.category.select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {getCategoryLabel(c)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Price (₹) *</Label>
                <Input
                  type="number"
                  min="0"
                  step="1"
                  value={form.basePrice}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, basePrice: e.target.value }))
                  }
                  placeholder="299"
                  data-ocid="admin.products.price.input"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Discount %</Label>
              <Input
                type="number"
                min="0"
                max="100"
                value={form.discountPercent}
                onChange={(e) =>
                  setForm((f) => ({ ...f, discountPercent: e.target.value }))
                }
                data-ocid="admin.products.discount.input"
              />
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Switch
                  checked={form.isActive}
                  onCheckedChange={(v) =>
                    setForm((f) => ({ ...f, isActive: v }))
                  }
                  data-ocid="admin.products.active.switch"
                />
                <Label>Active</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={form.isFeatured}
                  onCheckedChange={(v) =>
                    setForm((f) => ({ ...f, isFeatured: v }))
                  }
                  data-ocid="admin.products.featured.switch"
                />
                <Label>Featured</Label>
              </div>
            </div>

            {/* Image Upload */}
            <div className="space-y-2">
              <Label>Product Images</Label>
              {uploadedImages.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {uploadedImages.map((img, idx) => (
                    <div
                      key={`uploaded-${img.filename}-${idx}`}
                      className="relative group w-20 h-20 rounded-lg overflow-hidden border border-border/60 bg-muted"
                    >
                      <img
                        src={img.previewUrl}
                        alt={img.filename}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth"
                        aria-label="Remove image"
                      >
                        <X size={10} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {uploadingImages.map((u) => (
                <div
                  key={u.id}
                  className="flex items-center gap-2 text-xs text-muted-foreground"
                >
                  <span className="truncate max-w-[160px]">{u.filename}</span>
                  <Progress value={u.progress} className="flex-1 h-1.5" />
                  <span className="shrink-0">{u.progress}%</span>
                </div>
              ))}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleFileChange}
                data-ocid="admin.products.image.upload_button"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingImages.length > 0}
                className="border-primary/40 text-primary hover:bg-primary/5"
              >
                <ImagePlus size={14} className="mr-2" />
                {uploadingImages.length > 0 ? "Uploading…" : "Upload Images"}
              </Button>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDialogOpen(false)}
              data-ocid="admin.products.dialog.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSave}
              disabled={
                isSaving ||
                uploadingImages.length > 0 ||
                !form.name ||
                !form.basePrice
              }
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              data-ocid="admin.products.dialog.save_button"
            >
              {isSaving ? "Saving…" : "Save Product"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <AlertDialog
        open={deleteId !== null}
        onOpenChange={(v) => !v && setDeleteId(null)}
      >
        <AlertDialogContent data-ocid="admin.products.delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete product?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="admin.products.delete.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
              data-ocid="admin.products.delete.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
