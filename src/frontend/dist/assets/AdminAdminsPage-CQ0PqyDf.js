import { l as useInternetIdentity, r as reactExports, j as jsxRuntimeExports, i as Skeleton, k as ue } from "./index-DsaO0ubL.js";
import { P as Plus, A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-BasltuuQ.js";
import { B as Button } from "./button-xd3H9jtZ.js";
import { I as Input } from "./input-DQlEm6WU.js";
import { L as Label } from "./label-C8RAe0-p.js";
import { c as createLucideIcon, x as useAdmins, y as useAddAdmin, z as useRemoveAdmin } from "./useBackend-DvtH---2.js";
import { U as Users } from "./users-GzLF_kgh.js";
import { T as Trash2 } from "./trash-2-CkAnv9B5.js";
import "./index-Jg1QBmf-.js";
import "./index-CV0Q79oM.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m16 11 2 2 4-4", key: "9rsbq5" }],
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const UserCheck = createLucideIcon("user-check", __iconNode);
function AdminAdminsPage() {
  const { data: admins, isLoading } = useAdmins();
  const addAdmin = useAddAdmin();
  const removeAdmin = useRemoveAdmin();
  const { identity } = useInternetIdentity();
  const [newPrincipal, setNewPrincipal] = reactExports.useState("");
  const [removeTarget, setRemoveTarget] = reactExports.useState(null);
  const myPrincipal = (identity == null ? void 0 : identity.getPrincipal().toText()) ?? "";
  async function handleAdd() {
    const trimmed = newPrincipal.trim();
    if (!trimmed) {
      ue.error("Please enter a principal ID");
      return;
    }
    try {
      const success = await addAdmin.mutateAsync(trimmed);
      if (success) {
        ue.success("Admin added successfully");
        setNewPrincipal("");
      } else {
        ue.error(
          "Could not add admin. Check the principal ID and try again."
        );
      }
    } catch {
      ue.error("Failed to add admin");
    }
  }
  async function handleRemove() {
    if (!removeTarget) return;
    try {
      const success = await removeAdmin.mutateAsync(removeTarget);
      if (success) {
        ue.success("Admin removed");
      } else {
        ue.error("Could not remove admin");
      }
    } catch {
      ue.error("Failed to remove admin");
    }
    setRemoveTarget(null);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", "data-ocid": "admin.admins.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 20, className: "text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Admin Users" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Manage who can access and manage your store's admin panel" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/5 border border-primary/20 rounded-xl p-4 mb-6 flex gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { size: 18, className: "text-primary shrink-0 mt-0.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-foreground/80 space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "How admin access works" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          "Each admin logs in using their ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Internet Identity" }),
          " — a secure, password-free login that uses their device (fingerprint, Face ID, or security key)."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          "To add a new admin, ask them to log in at",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://identity.ic0.app",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "text-primary underline underline-offset-2",
              children: "identity.ic0.app"
            }
          ),
          " ",
          "and share their ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Principal ID" }),
          " with you. Paste it below."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "bg-card border border-border/60 rounded-xl p-5 mb-6",
        "data-ocid": "admin.admins.add.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground mb-1", children: "Add New Admin" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Paste the exact Internet Identity Principal ID of the person you want to grant admin access to." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "principal", children: "Principal ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "principal",
                value: newPrincipal,
                onChange: (e) => setNewPrincipal(e.target.value),
                placeholder: "e.g. aaaaa-bbbbb-ccccc-ddddd-eeeee-fffff-ggggg-hhhhh-cai",
                className: "font-mono text-xs",
                "data-ocid": "admin.admins.principal.input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              onClick: handleAdd,
              disabled: addAdmin.isPending || !newPrincipal.trim(),
              className: "mt-3 bg-primary hover:bg-primary/90 text-primary-foreground",
              "data-ocid": "admin.admins.add.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15, className: "mr-2" }),
                addAdmin.isPending ? "Adding…" : "Add Admin"
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "admin.admins.list.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground mb-3", children: "Current Admins" }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["a1", "a2"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-xl" }, k)) }) : !admins || admins.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-dashed border-border/80 rounded-xl py-10 text-center",
          "data-ocid": "admin.admins.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 24, className: "mx-auto text-muted-foreground mb-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No admins found." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: admins.map((principal, i) => {
        const isMe = principal === myPrincipal;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border/60 rounded-xl px-4 py-3 flex items-center gap-3",
            "data-ocid": `admin.admins.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { size: 17, className: "text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-foreground truncate", children: principal }),
                isMe && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary font-medium mt-0.5", children: "This is you (currently logged in)" })
              ] }),
              !isMe && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "icon",
                  variant: "ghost",
                  onClick: () => setRemoveTarget(principal),
                  className: "h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive",
                  "data-ocid": `admin.admins.delete_button.${i + 1}`,
                  "aria-label": "Remove admin",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15 })
                }
              )
            ]
          },
          principal
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: removeTarget !== null,
        onOpenChange: (v) => !v && setRemoveTarget(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "admin.admins.remove.dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Remove admin access?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This person will no longer be able to log in and manage the store. You can add them back at any time." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "admin.admins.remove.cancel_button", children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleRemove,
                className: "bg-destructive hover:bg-destructive/90 text-destructive-foreground",
                "data-ocid": "admin.admins.remove.confirm_button",
                children: "Remove Admin"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  AdminAdminsPage as default
};
