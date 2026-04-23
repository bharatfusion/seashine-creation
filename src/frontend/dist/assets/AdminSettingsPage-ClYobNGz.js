import { r as reactExports, j as jsxRuntimeExports, c as cn, i as Skeleton, k as ue } from "./index-DsaO0ubL.js";
import { B as Button } from "./button-xd3H9jtZ.js";
import { I as Input } from "./input-DQlEm6WU.js";
import { P as Primitive, L as Label } from "./label-C8RAe0-p.js";
import { I as ImagePlus, P as Progress } from "./progress-BbTLFiws.js";
import { c as createLucideIcon, h as useSiteSettings, w as useUpdateSiteSettings, E as ExternalBlob } from "./useBackend-DvtH---2.js";
import { S as Settings } from "./settings-hoIoBA4T.js";
import { X } from "./x-BWQUqeSD.js";
import { P as Phone, I as Instagram, M as MapPin } from "./phone-DdWhWpwO.js";
import { M as MessageCircle } from "./message-circle-Dq7d-q2_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8", key: "7n84p3" }]
];
const AtSign = createLucideIcon("at-sign", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
];
const Building2 = createLucideIcon("building-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z", key: "1jg4f8" }
  ]
];
const Facebook = createLucideIcon("facebook", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
];
const Globe = createLucideIcon("globe", __iconNode);
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
function AdminSettingsPage() {
  const { data: settings, isLoading } = useSiteSettings();
  const updateSettings = useUpdateSiteSettings();
  const [form, setForm] = reactExports.useState({
    brandName: "Seashine Creation",
    tagline: "Turning memories into art",
    phone: "",
    email: "",
    address: "",
    whatsappNumber: "",
    instagramUrl: "",
    facebookUrl: ""
  });
  const [logoBlob, setLogoBlob] = reactExports.useState(void 0);
  const [logoPreview, setLogoPreview] = reactExports.useState("");
  const [uploadProgress, setUploadProgress] = reactExports.useState(null);
  const fileInputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (settings) {
      setForm({
        brandName: settings.brandName,
        tagline: settings.tagline,
        phone: settings.phone,
        email: settings.email,
        address: settings.address,
        whatsappNumber: settings.whatsappNumber,
        instagramUrl: settings.instagramUrl,
        facebookUrl: settings.facebookUrl
      });
      if (settings.logoImageId) {
        setLogoBlob(settings.logoImageId);
        setLogoPreview(settings.logoImageId.getDirectURL());
      }
    }
  }, [settings]);
  async function handleLogoChange(e) {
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
      setLogoPreview(URL.createObjectURL(file));
      setLogoBlob(blob);
    } catch {
      ue.error("Failed to upload logo");
    } finally {
      setUploadProgress(null);
    }
  }
  function removeLogo() {
    if (logoPreview.startsWith("blob:")) URL.revokeObjectURL(logoPreview);
    setLogoBlob(void 0);
    setLogoPreview("");
  }
  async function handleSave() {
    try {
      await updateSettings.mutateAsync({
        ...form,
        logoImageId: logoBlob
      });
      ue.success("Settings saved successfully!");
    } catch {
      ue.error("Failed to save settings");
    }
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-1/3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" })
    ] });
  }
  function field(id, label, placeholder, icon, ocid, type = "text") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: id, children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id,
            type,
            value: form[id],
            onChange: (e) => setForm((f) => ({ ...f, [id]: e.target.value })),
            placeholder,
            className: "pl-9",
            "data-ocid": ocid
          }
        )
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", "data-ocid": "admin.settings.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { size: 20, className: "text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Store Settings" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Update your brand identity, contact info, and social links" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "bg-card border border-border/60 rounded-xl p-5 space-y-4",
          "data-ocid": "admin.settings.brand.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 16, className: "text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Brand Identity" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Store Logo" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Upload your logo (PNG or SVG with transparent background recommended)." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                logoPreview ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-16 h-16 rounded-lg overflow-hidden border border-border/60 bg-muted group", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: logoPreview,
                      alt: "Logo preview",
                      className: "w-full h-full object-contain p-1"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: removeLogo,
                      className: "absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth",
                      "aria-label": "Remove logo",
                      "data-ocid": "admin.settings.logo.delete_button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10 })
                    }
                  )
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-lg border-2 border-dashed border-border/60 flex items-center justify-center text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { size: 20 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1", children: [
                  uploadProgress !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: uploadProgress, className: "flex-1 h-1.5" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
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
                      onChange: handleLogoChange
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
                      "data-ocid": "admin.settings.logo.upload_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { size: 13, className: "mr-1.5" }),
                        logoPreview ? "Change Logo" : "Upload Logo"
                      ]
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "brandName", children: "Brand Name *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "brandName",
                  value: form.brandName,
                  onChange: (e) => setForm((f) => ({ ...f, brandName: e.target.value })),
                  placeholder: "Seashine Creation",
                  "data-ocid": "admin.settings.brand_name.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "tagline", children: "Tagline" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "tagline",
                  value: form.tagline,
                  onChange: (e) => setForm((f) => ({ ...f, tagline: e.target.value })),
                  placeholder: "Turning memories into art",
                  "data-ocid": "admin.settings.tagline.input"
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "bg-card border border-border/60 rounded-xl p-5 space-y-4",
          "data-ocid": "admin.settings.contact.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 16, className: "text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Contact Details" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground -mt-2", children: "This information appears in your store's footer and contact page." }),
            field(
              "phone",
              "Phone Number",
              "e.g. 9654939307",
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 14 }),
              "admin.settings.phone.input",
              "tel"
            ),
            field(
              "email",
              "Email Address",
              "e.g. hello@seashinecreation.com",
              /* @__PURE__ */ jsxRuntimeExports.jsx(AtSign, { size: 14 }),
              "admin.settings.email.input",
              "email"
            ),
            field(
              "address",
              "Business Address",
              "e.g. Delhi, India",
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14 }),
              "admin.settings.address.input"
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "whatsappNumber", children: "WhatsApp Number" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: 'Used for the "Order on WhatsApp" button on product pages.' }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 14 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "whatsappNumber",
                    value: form.whatsappNumber,
                    onChange: (e) => setForm((f) => ({ ...f, whatsappNumber: e.target.value })),
                    placeholder: "10-digit number, e.g. 9654939307",
                    className: "pl-9",
                    "data-ocid": "admin.settings.whatsapp.input"
                  }
                )
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "section",
        {
          className: "bg-card border border-border/60 rounded-xl p-5 space-y-4",
          "data-ocid": "admin.settings.social.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { size: 16, className: "text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Social Media" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground -mt-2", children: "Add your social media profile URLs to show them in the footer." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "instagramUrl", children: "Instagram URL" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { size: 14 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "instagramUrl",
                    value: form.instagramUrl,
                    onChange: (e) => setForm((f) => ({ ...f, instagramUrl: e.target.value })),
                    placeholder: "https://instagram.com/seashinecreation",
                    className: "pl-9",
                    "data-ocid": "admin.settings.instagram.input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "facebookUrl", children: "Facebook URL" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facebook, { size: 14 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "facebookUrl",
                    value: form.facebookUrl,
                    onChange: (e) => setForm((f) => ({ ...f, facebookUrl: e.target.value })),
                    placeholder: "https://facebook.com/seashinecreation",
                    className: "pl-9",
                    "data-ocid": "admin.settings.facebook.input"
                  }
                )
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          size: "lg",
          onClick: handleSave,
          disabled: updateSettings.isPending || uploadProgress !== null,
          className: "bg-primary hover:bg-primary/90 text-primary-foreground font-semibold w-full sm:w-auto",
          "data-ocid": "admin.settings.save.button",
          children: updateSettings.isPending ? "Saving…" : "Save Settings"
        }
      )
    ] })
  ] });
}
export {
  AdminSettingsPage as default
};
