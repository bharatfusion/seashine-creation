import { r as reactExports, j as jsxRuntimeExports, i as Skeleton, k as ue } from "./index-DsaO0ubL.js";
import { P as Plus, A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-BasltuuQ.js";
import { B as Badge } from "./badge-DwkejIj-.js";
import { B as Button } from "./button-xd3H9jtZ.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-D3yxKnY5.js";
import { I as Input } from "./input-DQlEm6WU.js";
import { L as Label } from "./label-C8RAe0-p.js";
import { I as ImagePlus, P as Progress } from "./progress-BbTLFiws.js";
import { S as Switch } from "./switch-O9GqKRgp.js";
import { j as useAllBanners, r as useCreateBanner, s as useUpdateBanner, t as useDeleteBanner, E as ExternalBlob } from "./useBackend-DvtH---2.js";
import { I as Image } from "./image-D-LFKlJw.js";
import { P as Pencil } from "./pencil-DULi-jsV.js";
import { T as Trash2 } from "./trash-2-CkAnv9B5.js";
import "./index-Jg1QBmf-.js";
import "./index-CV0Q79oM.js";
import "./x-BWQUqeSD.js";
import "./index-BMrcuWIv.js";
const EMPTY_FORM = {
  title: "",
  subtitle: "",
  linkUrl: "",
  isActive: true,
  order: "1"
};
function AdminBannersPage() {
  const { data: banners, isLoading } = useAllBanners();
  const createBanner = useCreateBanner();
  const updateBanner = useUpdateBanner();
  const deleteBanner = useDeleteBanner();
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const [editBanner, setEditBanner] = reactExports.useState(null);
  const [deleteId, setDeleteId] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [uploadedBlob, setUploadedBlob] = reactExports.useState(null);
  const [previewUrl, setPreviewUrl] = reactExports.useState("");
  const [uploadProgress, setUploadProgress] = reactExports.useState(null);
  const fileInputRef = reactExports.useRef(null);
  function openCreate() {
    setEditBanner(null);
    setForm({ ...EMPTY_FORM, order: String(((banners == null ? void 0 : banners.length) ?? 0) + 1) });
    setUploadedBlob(null);
    setPreviewUrl("");
    setUploadProgress(null);
    setDialogOpen(true);
  }
  function openEdit(b) {
    setEditBanner(b);
    setForm({
      title: b.title,
      subtitle: b.subtitle,
      linkUrl: b.linkUrl,
      isActive: b.isActive,
      order: Number(b.order).toString()
    });
    setUploadedBlob(b.imageId);
    setPreviewUrl(b.imageId.getDirectURL());
    setUploadProgress(null);
    setDialogOpen(true);
  }
  async function handleFileChange(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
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
      ue.error("Failed to upload image");
    } finally {
      setUploadProgress(null);
    }
  }
  async function handleSave() {
    if (!uploadedBlob) {
      ue.error("Please upload a banner image");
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
          imageId: uploadedBlob
        });
        ue.success("Banner updated");
      } else {
        await createBanner.mutateAsync({
          title: form.title,
          subtitle: form.subtitle,
          imageId: uploadedBlob,
          linkUrl: form.linkUrl,
          isActive: form.isActive,
          order: BigInt(Number.parseInt(form.order) || 1)
        });
        ue.success("Banner created");
      }
      setDialogOpen(false);
    } catch {
      ue.error("Failed to save banner");
    }
  }
  async function handleDelete() {
    if (deleteId === null) return;
    try {
      await deleteBanner.mutateAsync(deleteId);
      ue.success("Banner deleted");
    } catch {
      ue.error("Failed to delete banner");
    }
    setDeleteId(null);
  }
  const isSaving = createBanner.isPending || updateBanner.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.banners.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Banners" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Promotional banners shown at the top of your store" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openCreate,
          className: "bg-primary hover:bg-primary/90 text-primary-foreground",
          "data-ocid": "admin.banners.add.button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16, className: "mr-2" }),
            "Add Banner"
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["s1", "s2", "s3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full rounded-xl" }, k)) }) : !banners || banners.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-16 text-center bg-card border border-dashed border-border/80 rounded-xl",
        "data-ocid": "admin.banners.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { size: 24, className: "text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: "No banners yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4 max-w-xs", children: "Add a banner to show a full-width promotional image at the top of your homepage." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: openCreate,
              variant: "outline",
              className: "border-primary/40 text-primary hover:bg-primary/5",
              "data-ocid": "admin.banners.empty_add.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15, className: "mr-2" }),
                "Add Your First Banner"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: banners.slice().sort((a, b) => Number(a.order) - Number(b.order)).map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border/60 rounded-xl overflow-hidden flex gap-0",
        "data-ocid": `admin.banners.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-32 h-20 shrink-0 bg-muted", children: b.imageId ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: b.imageId.getDirectURL(),
              alt: b.title,
              className: "w-full h-full object-cover"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { size: 20 }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 p-3 min-w-0 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground truncate", children: b.title || "(No title)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: `text-xs border-0 shrink-0 ${b.isActive ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`,
                    children: b.isActive ? "Active" : "Hidden"
                  }
                )
              ] }),
              b.subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: b.subtitle }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground/60 mt-0.5", children: [
                "Order: ",
                Number(b.order),
                b.linkUrl && ` · ${b.linkUrl}`
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "icon",
                  variant: "ghost",
                  onClick: () => openEdit(b),
                  className: "h-8 w-8 text-muted-foreground hover:text-primary",
                  "data-ocid": `admin.banners.edit_button.${i + 1}`,
                  "aria-label": "Edit banner",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 15 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "icon",
                  variant: "ghost",
                  onClick: () => setDeleteId(b.id),
                  className: "h-8 w-8 text-muted-foreground hover:text-destructive",
                  "data-ocid": `admin.banners.delete_button.${i + 1}`,
                  "aria-label": "Delete banner",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15 })
                }
              )
            ] })
          ] })
        ]
      },
      b.id.toString()
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: dialogOpen, onOpenChange: setDialogOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "sm:max-w-md max-h-[90vh] overflow-y-auto",
        "data-ocid": "admin.banners.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: editBanner ? "Edit Banner" : "Add New Banner" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Banner Image *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Recommended size: 1400×500 px. Wide landscape images work best." }),
              previewUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-28 rounded-lg overflow-hidden bg-muted border border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: previewUrl,
                  alt: "Banner preview",
                  className: "w-full h-full object-cover"
                }
              ) }),
              uploadProgress !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: uploadProgress, className: "flex-1 h-1.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "shrink-0", children: [
                  uploadProgress,
                  "%"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: fileInputRef,
                  type: "file",
                  accept: "image/*",
                  className: "hidden",
                  onChange: handleFileChange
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
                  disabled: uploadProgress !== null,
                  className: "border-primary/40 text-primary hover:bg-primary/5",
                  "data-ocid": "admin.banners.image.upload_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { size: 14, className: "mr-2" }),
                    previewUrl ? "Change Image" : "Upload Image"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Banner Title" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: form.title,
                  onChange: (e) => setForm((f) => ({ ...f, title: e.target.value })),
                  placeholder: "e.g. New Collection — Resin Keychains",
                  "data-ocid": "admin.banners.title.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Subtitle / Caption" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: form.subtitle,
                  onChange: (e) => setForm((f) => ({ ...f, subtitle: e.target.value })),
                  placeholder: "e.g. Handcrafted with love, starting ₹299",
                  "data-ocid": "admin.banners.subtitle.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Link URL (optional)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: form.linkUrl,
                  onChange: (e) => setForm((f) => ({ ...f, linkUrl: e.target.value })),
                  placeholder: "e.g. /products or https://...",
                  "data-ocid": "admin.banners.link.input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "When clicked, the banner will navigate to this URL." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Display Order" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "number",
                    min: "1",
                    value: form.order,
                    onChange: (e) => setForm((f) => ({ ...f, order: e.target.value })),
                    placeholder: "1",
                    "data-ocid": "admin.banners.order.input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Lower = shown first" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Visibility" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Switch,
                    {
                      checked: form.isActive,
                      onCheckedChange: (v) => setForm((f) => ({ ...f, isActive: v })),
                      "data-ocid": "admin.banners.active.switch"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: form.isActive ? "Visible" : "Hidden" })
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => setDialogOpen(false),
                "data-ocid": "admin.banners.dialog.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                onClick: handleSave,
                disabled: isSaving || uploadProgress !== null || !uploadedBlob,
                className: "bg-primary hover:bg-primary/90 text-primary-foreground",
                "data-ocid": "admin.banners.dialog.save_button",
                children: isSaving ? "Saving…" : "Save Banner"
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
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "admin.banners.delete.dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete banner?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This will permanently remove the banner from your store. This cannot be undone." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "admin.banners.delete.cancel_button", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-destructive hover:bg-destructive/90 text-destructive-foreground",
                "data-ocid": "admin.banners.delete.confirm_button",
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
  AdminBannersPage as default
};
