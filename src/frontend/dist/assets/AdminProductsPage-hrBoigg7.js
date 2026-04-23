import { r as reactExports, S as SAMPLE_PRODUCTS, j as jsxRuntimeExports, i as Skeleton, a as SAMPLE_PRODUCT_IMAGES, g as getCategoryLabel, f as formatPrice, k as ue } from "./index-DsaO0ubL.js";
import { P as Plus, A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-BasltuuQ.js";
import { B as Badge } from "./badge-DwkejIj-.js";
import { B as Button } from "./button-xd3H9jtZ.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-D3yxKnY5.js";
import { I as Input } from "./input-DQlEm6WU.js";
import { L as Label } from "./label-C8RAe0-p.js";
import { I as ImagePlus, P as Progress } from "./progress-BbTLFiws.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BwaNeVTr.js";
import { S as Switch } from "./switch-O9GqKRgp.js";
import { T as Textarea } from "./textarea-CQZVPP5D.js";
import { d as useProducts, k as useCreateProduct, l as useUpdateProduct, m as useDeleteProduct, E as ExternalBlob } from "./useBackend-DvtH---2.js";
import { P as Pencil } from "./pencil-DULi-jsV.js";
import { T as Trash2 } from "./trash-2-CkAnv9B5.js";
import { X } from "./x-BWQUqeSD.js";
import "./index-Jg1QBmf-.js";
import "./index-CV0Q79oM.js";
import "./index-BMrcuWIv.js";
import "./chevron-down-CKCd7yI7.js";
const CATEGORIES = ["keychain", "nameplate", "photoframe"];
const EMPTY_FORM = {
  name: "",
  description: "",
  category: "keychain",
  basePrice: "",
  discountPercent: "0",
  isActive: true,
  isFeatured: false
};
function AdminProductsPage() {
  const { data: products, isLoading } = useProducts();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const [editProduct, setEditProduct] = reactExports.useState(null);
  const [deleteId, setDeleteId] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [uploadedImages, setUploadedImages] = reactExports.useState([]);
  const [uploadingImages, setUploadingImages] = reactExports.useState([]);
  const fileInputRef = reactExports.useRef(null);
  const displayProducts = products && products.length > 0 ? products : SAMPLE_PRODUCTS;
  function openCreate() {
    setEditProduct(null);
    setForm(EMPTY_FORM);
    setUploadedImages([]);
    setUploadingImages([]);
    setDialogOpen(true);
  }
  function openEdit(p) {
    setEditProduct(p);
    setForm({
      name: p.name,
      description: p.description,
      category: p.category,
      basePrice: (Number(p.basePrice) / 100).toString(),
      discountPercent: Number(p.discountPercent).toString(),
      isActive: p.isActive,
      isFeatured: p.isFeatured
    });
    const existing = p.images.map((blob, idx) => ({
      blob,
      previewUrl: blob.getDirectURL(),
      filename: `image-${idx + 1}`
    }));
    setUploadedImages(existing);
    setUploadingImages([]);
    setDialogOpen(true);
  }
  async function handleFileChange(e) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    e.target.value = "";
    for (const file of files) {
      const uploadId = `${file.name}-${Date.now()}`;
      setUploadingImages((prev) => [
        ...prev,
        { filename: file.name, progress: 0, id: uploadId }
      ]);
      try {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) => {
          setUploadingImages(
            (prev) => prev.map((u) => u.id === uploadId ? { ...u, progress: pct } : u)
          );
        });
        const previewUrl = URL.createObjectURL(file);
        setUploadedImages((prev) => [
          ...prev,
          { blob, previewUrl, filename: file.name }
        ]);
      } catch {
        ue.error(`Failed to upload ${file.name}`);
      } finally {
        setUploadingImages((prev) => prev.filter((u) => u.id !== uploadId));
      }
    }
  }
  function removeImage(idx) {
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
      Math.round(Number.parseFloat(form.basePrice) * 100)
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
          isFeatured: form.isFeatured
        });
        ue.success("Product updated");
      } else {
        await createProduct.mutateAsync({
          name: form.name,
          description: form.description,
          category: form.category,
          basePrice,
          discountPercent,
          images: uploadedImages.map((u) => u.blob),
          isActive: form.isActive,
          isFeatured: form.isFeatured
        });
        ue.success("Product created");
      }
      setDialogOpen(false);
    } catch {
      ue.error("Failed to save product");
    }
  }
  async function handleDelete() {
    if (deleteId === null) return;
    try {
      await deleteProduct.mutateAsync(deleteId);
      ue.success("Product deleted");
    } catch {
      ue.error("Failed to delete product");
    }
    setDeleteId(null);
  }
  const isSaving = createProduct.isPending || updateProduct.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.products.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Products" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
          displayProducts.length,
          " products"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openCreate,
          className: "bg-primary hover:bg-primary/90 text-primary-foreground",
          "data-ocid": "admin.products.add.button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16, className: "mr-2" }),
            "Add Product"
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full rounded-xl" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: displayProducts.map((p, i) => {
      var _a;
      const img = ((_a = p.images[0]) == null ? void 0 : _a.getDirectURL()) ?? SAMPLE_PRODUCT_IMAGES[p.category];
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border/60 rounded-xl overflow-hidden flex gap-0",
          "data-ocid": `admin.products.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 shrink-0 bg-muted self-stretch", children: img ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: img,
                alt: p.name,
                className: "w-full h-full object-cover"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { size: 20 }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 p-3 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground truncate", children: p.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: getCategoryLabel(p.category) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary font-semibold text-sm mt-1", children: formatPrice(p.basePrice) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1.5 shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: p.isActive ? "default" : "secondary",
                      className: p.isActive ? "bg-primary/10 text-primary border-0 text-xs" : "text-xs",
                      children: p.isActive ? "Active" : "Hidden"
                    }
                  ),
                  p.isFeatured && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-accent/20 text-foreground border-0 text-xs", children: "Featured" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "icon",
                    variant: "ghost",
                    onClick: () => openEdit(p),
                    className: "h-7 w-7 text-muted-foreground hover:text-primary",
                    "data-ocid": `admin.products.edit_button.${i + 1}`,
                    "aria-label": "Edit product",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 14 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "icon",
                    variant: "ghost",
                    onClick: () => setDeleteId(p.id),
                    className: "h-7 w-7 text-muted-foreground hover:text-destructive",
                    "data-ocid": `admin.products.delete_button.${i + 1}`,
                    "aria-label": "Delete product",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
                  }
                )
              ] })
            ] })
          ]
        },
        p.id.toString()
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: dialogOpen, onOpenChange: setDialogOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "sm:max-w-lg max-h-[90vh] overflow-y-auto",
        "data-ocid": "admin.products.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: editProduct ? "Edit Product" : "Add New Product" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Product Name *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: form.name,
                  onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
                  placeholder: "e.g. Ocean Keychain",
                  "data-ocid": "admin.products.name.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Description" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  value: form.description,
                  onChange: (e) => setForm((f) => ({ ...f, description: e.target.value })),
                  rows: 2,
                  placeholder: "Describe this product — materials, size, customization options, care instructions…",
                  "data-ocid": "admin.products.description.textarea"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Category" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Select,
                  {
                    value: form.category,
                    onValueChange: (v) => setForm((f) => ({ ...f, category: v })),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "admin.products.category.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: getCategoryLabel(c) }, c)) })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Price (₹) *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "number",
                    min: "0",
                    step: "1",
                    value: form.basePrice,
                    onChange: (e) => setForm((f) => ({ ...f, basePrice: e.target.value })),
                    placeholder: "299",
                    "data-ocid": "admin.products.price.input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Discount %" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "number",
                  min: "0",
                  max: "100",
                  value: form.discountPercent,
                  onChange: (e) => setForm((f) => ({ ...f, discountPercent: e.target.value })),
                  "data-ocid": "admin.products.discount.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Switch,
                  {
                    checked: form.isActive,
                    onCheckedChange: (v) => setForm((f) => ({ ...f, isActive: v })),
                    "data-ocid": "admin.products.active.switch"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Active" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Switch,
                  {
                    checked: form.isFeatured,
                    onCheckedChange: (v) => setForm((f) => ({ ...f, isFeatured: v })),
                    "data-ocid": "admin.products.featured.switch"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Featured" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Product Images" }),
              uploadedImages.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: uploadedImages.map((img, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "relative group w-20 h-20 rounded-lg overflow-hidden border border-border/60 bg-muted",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: img.previewUrl,
                        alt: img.filename,
                        className: "w-full h-full object-cover"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => removeImage(idx),
                        className: "absolute top-1 right-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth",
                        "aria-label": "Remove image",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10 })
                      }
                    )
                  ]
                },
                `uploaded-${img.filename}-${idx}`
              )) }),
              uploadingImages.map((u) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-2 text-xs text-muted-foreground",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate max-w-[160px]", children: u.filename }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: u.progress, className: "flex-1 h-1.5" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "shrink-0", children: [
                      u.progress,
                      "%"
                    ] })
                  ]
                },
                u.id
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: fileInputRef,
                  type: "file",
                  accept: "image/*",
                  multiple: true,
                  className: "hidden",
                  onChange: handleFileChange,
                  "data-ocid": "admin.products.image.upload_button"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  onClick: () => {
                    var _a;
                    return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                  },
                  disabled: uploadingImages.length > 0,
                  className: "border-primary/40 text-primary hover:bg-primary/5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { size: 14, className: "mr-2" }),
                    uploadingImages.length > 0 ? "Uploading…" : "Upload Images"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => setDialogOpen(false),
                "data-ocid": "admin.products.dialog.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                onClick: handleSave,
                disabled: isSaving || uploadingImages.length > 0 || !form.name || !form.basePrice,
                className: "bg-primary hover:bg-primary/90 text-primary-foreground",
                "data-ocid": "admin.products.dialog.save_button",
                children: isSaving ? "Saving…" : "Save Product"
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: deleteId !== null,
        onOpenChange: (v) => !v && setDeleteId(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "admin.products.delete.dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete product?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This action cannot be undone." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "admin.products.delete.cancel_button", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-destructive hover:bg-destructive/90 text-destructive-foreground",
                "data-ocid": "admin.products.delete.confirm_button",
                children: "Delete"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  AdminProductsPage as default
};
