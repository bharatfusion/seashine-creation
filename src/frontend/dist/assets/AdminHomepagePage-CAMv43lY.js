import { r as reactExports, S as SAMPLE_PRODUCTS, j as jsxRuntimeExports, i as Skeleton, k as ue } from "./index-DsaO0ubL.js";
import { P as Plus, A as AlertDialog, h as AlertDialogTrigger, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-BasltuuQ.js";
import { B as Button } from "./button-xd3H9jtZ.js";
import { I as Input } from "./input-DQlEm6WU.js";
import { L as Label } from "./label-C8RAe0-p.js";
import { S as Switch } from "./switch-O9GqKRgp.js";
import { a as useHomepageContent, d as useProducts, q as useUpdateHomepageContent } from "./useBackend-DvtH---2.js";
import { X } from "./x-BWQUqeSD.js";
import "./index-Jg1QBmf-.js";
import "./index-CV0Q79oM.js";
import "./index-BMrcuWIv.js";
function AdminHomepagePage() {
  const { data: content, isLoading } = useHomepageContent();
  const { data: allProducts } = useProducts();
  const updateContent = useUpdateHomepageContent();
  const [heroTitle, setHeroTitle] = reactExports.useState("Seashine Creation");
  const [heroSubtitle, setHeroSubtitle] = reactExports.useState("Turning memories into art");
  const [whyItems, setWhyItems] = reactExports.useState([]);
  const [featuredIds, setFeaturedIds] = reactExports.useState([]);
  reactExports.useEffect(() => {
    if (content) {
      setHeroTitle(content.heroTitle);
      setHeroSubtitle(content.heroSubtitle);
      setWhyItems(content.whyChooseUs);
      setFeaturedIds(content.featuredProductIds);
    }
  }, [content]);
  const displayProducts = allProducts && allProducts.length > 0 ? allProducts : SAMPLE_PRODUCTS;
  async function handleSave() {
    try {
      await updateContent.mutateAsync({
        heroTitle,
        heroSubtitle,
        whyChooseUs: whyItems,
        featuredProductIds: featuredIds,
        bannerIds: (content == null ? void 0 : content.bannerIds) ?? []
      });
      ue.success("Homepage updated");
    } catch {
      ue.error("Failed to update homepage");
    }
  }
  function toggleFeatured(id) {
    setFeaturedIds(
      (ids) => ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]
    );
  }
  function updateWhyItem(index, field, value) {
    setWhyItems(
      (items) => items.map(
        (item, i) => i === index ? { ...item, [field]: value } : item
      )
    );
  }
  function addWhyItem() {
    setWhyItems((items) => [...items, { title: "", description: "" }]);
  }
  function removeWhyItem(index) {
    setWhyItems((items) => items.filter((_, i) => i !== index));
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-1/3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", "data-ocid": "admin.homepage.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Homepage Content" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Manage hero text, featured products, and Why Choose Us section" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border/60 rounded-xl p-5 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Hero Section" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Hero Title" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: heroTitle,
              onChange: (e) => setHeroTitle(e.target.value),
              "data-ocid": "admin.homepage.hero_title.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Hero Subtitle" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: heroSubtitle,
              onChange: (e) => setHeroSubtitle(e.target.value),
              "data-ocid": "admin.homepage.hero_subtitle.input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border/60 rounded-xl p-5 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Featured Products" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Toggle products to feature on the homepage" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: displayProducts.slice(0, 12).map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-between py-2 border-b border-border/60 last:border-0",
            "data-ocid": `admin.homepage.featured.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: p.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Switch,
                {
                  checked: featuredIds.includes(p.id),
                  onCheckedChange: () => toggleFeatured(p.id),
                  "data-ocid": `admin.homepage.featured.switch.${i + 1}`
                }
              )
            ]
          },
          p.id.toString()
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border/60 rounded-xl p-5 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "Why Choose Us" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              onClick: addWhyItem,
              className: "border-primary/40 text-primary hover:bg-primary/5",
              "data-ocid": "admin.homepage.why_add.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14, className: "mr-1" }),
                "Add"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          whyItems.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border border-border/60 rounded-lg p-4 space-y-3 relative",
              "data-ocid": `admin.homepage.why.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialog, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "absolute top-3 right-3 text-muted-foreground hover:text-destructive transition-smooth",
                      "aria-label": "Remove item",
                      "data-ocid": `admin.homepage.why.delete_button.${i + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 15 })
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "admin.homepage.why.remove.dialog", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Remove Section?" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This will remove this section from the homepage." })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "admin.homepage.why.remove.cancel_button", children: "Cancel" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        AlertDialogAction,
                        {
                          onClick: () => removeWhyItem(i),
                          "data-ocid": "admin.homepage.why.remove.confirm_button",
                          children: "Remove"
                        }
                      )
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Title" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: item.title,
                      onChange: (e) => updateWhyItem(i, "title", e.target.value),
                      placeholder: "e.g. Handcrafted"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Description" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: item.description,
                      onChange: (e) => updateWhyItem(i, "description", e.target.value),
                      placeholder: "Short description"
                    }
                  )
                ] })
              ]
            },
            item.title || `why-item-${i}`
          )),
          whyItems.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-4", children: "No items. Add one above." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          size: "lg",
          onClick: handleSave,
          disabled: updateContent.isPending,
          className: "bg-primary hover:bg-primary/90 text-primary-foreground font-semibold w-full sm:w-auto",
          "data-ocid": "admin.homepage.save.button",
          children: updateContent.isPending ? "Saving…" : "Save Homepage"
        }
      )
    ] })
  ] });
}
export {
  AdminHomepagePage as default
};
