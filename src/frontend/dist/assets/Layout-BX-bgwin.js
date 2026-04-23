import { R as React2, j as jsxRuntimeExports, L as Link, r as reactExports, c as cn } from "./index-DsaO0ubL.js";
import { c as createLucideIcon, h as useSiteSettings } from "./useBackend-DvtH---2.js";
import { I as Instagram, P as Phone, M as MapPin } from "./phone-DdWhWpwO.js";
import { B as Button } from "./button-xd3H9jtZ.js";
import { C as ChevronDown } from "./chevron-down-CKCd7yI7.js";
import { X } from "./x-BWQUqeSD.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ]
];
const Heart = createLucideIcon("heart", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M4 12h16", key: "1lakjw" }],
  ["path", { d: "M4 18h16", key: "19g7jn" }],
  ["path", { d: "M4 6h16", key: "1o0s65" }]
];
const Menu = createLucideIcon("menu", __iconNode);
var DefaultContext = {
  color: void 0,
  size: void 0,
  className: void 0,
  style: void 0,
  attr: void 0
};
var IconContext = React2.createContext && /* @__PURE__ */ React2.createContext(DefaultContext);
var _excluded = ["attr", "size", "title"];
function _objectWithoutProperties(e, t) {
  if (null == e) return {};
  var o, r, i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function(n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
      _defineProperty(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function Tree2Element(tree) {
  return tree && tree.map((node, i) => /* @__PURE__ */ React2.createElement(node.tag, _objectSpread({
    key: i
  }, node.attr), Tree2Element(node.child)));
}
function GenIcon(data) {
  return (props) => /* @__PURE__ */ React2.createElement(IconBase, _extends({
    attr: _objectSpread({}, data.attr)
  }, props), Tree2Element(data.child));
}
function IconBase(props) {
  var elem = (conf) => {
    var {
      attr,
      size,
      title
    } = props, svgProps = _objectWithoutProperties(props, _excluded);
    var computedSize = size || conf.size || "1em";
    var className;
    if (conf.className) className = conf.className;
    if (props.className) className = (className ? className + " " : "") + props.className;
    return /* @__PURE__ */ React2.createElement("svg", _extends({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, conf.attr, attr, svgProps, {
      className,
      style: _objectSpread(_objectSpread({
        color: props.color || conf.color
      }, conf.style), props.style),
      height: computedSize,
      width: computedSize,
      xmlns: "http://www.w3.org/2000/svg"
    }), title && /* @__PURE__ */ React2.createElement("title", null, title), props.children);
  };
  return IconContext !== void 0 ? /* @__PURE__ */ React2.createElement(IconContext.Consumer, null, (conf) => elem(conf)) : elem(DefaultContext);
}
function SiWhatsapp(props) {
  return GenIcon({ "attr": { "role": "img", "viewBox": "0 0 24 24" }, "child": [{ "tag": "path", "attr": { "d": "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" }, "child": [] }] })(props);
}
function SiRazorpay(props) {
  return GenIcon({ "attr": { "role": "img", "viewBox": "0 0 24 24" }, "child": [{ "tag": "path", "attr": { "d": "M22.436 0l-11.91 7.773-1.174 4.276 6.625-4.297L11.65 24h4.391l6.395-24zM14.26 10.098L3.389 17.166 1.564 24h9.008l3.688-13.902Z" }, "child": [] }] })(props);
}
function SiFacebook(props) {
  return GenIcon({ "attr": { "role": "img", "viewBox": "0 0 24 24" }, "child": [{ "tag": "path", "attr": { "d": "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" }, "child": [] }] })(props);
}
function Footer() {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const hostname = typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;
  const { data: settings } = useSiteSettings();
  const brandName = (settings == null ? void 0 : settings.brandName) ?? "Seashine Creation";
  const phone = (settings == null ? void 0 : settings.phone) ?? "9654939307";
  const whatsappNumber = (settings == null ? void 0 : settings.whatsappNumber) ?? "9654939307";
  const email = (settings == null ? void 0 : settings.email) ?? "hello@seashinecreation.com";
  const address = (settings == null ? void 0 : settings.address) ?? "Delhi, India";
  const instagramUrl = (settings == null ? void 0 : settings.instagramUrl) ?? "https://www.instagram.com";
  const facebookUrl = (settings == null ? void 0 : settings.facebookUrl) ?? "";
  const waLink = `https://wa.me/91${whatsappNumber.replace(/\D/g, "")}`;
  const telLink = `tel:+91${phone.replace(/\D/g, "")}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "bg-card border-t mt-20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "inline-block mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl font-semibold text-primary", children: brandName }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed max-w-xs mb-4", children: "Handcrafted resin art that preserves your precious memories in timeless, wearable pieces. Every creation is made with love and care." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: waLink,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-smooth",
              "aria-label": "Chat on WhatsApp",
              "data-ocid": "footer.whatsapp.link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SiWhatsapp, { size: 18 }),
                "Chat on WhatsApp"
              ]
            }
          ),
          instagramUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "|" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: instagramUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "text-muted-foreground hover:text-primary transition-smooth",
                "aria-label": "Follow on Instagram",
                "data-ocid": "footer.instagram.link",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { size: 18 })
              }
            )
          ] }),
          facebookUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "|" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: facebookUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "text-muted-foreground hover:text-primary transition-smooth",
                "aria-label": "Follow on Facebook",
                "data-ocid": "footer.facebook.link",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SiFacebook, { size: 18 })
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-4 text-base", children: "Quick Links" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5", children: [
          { label: "Home", href: "/" },
          { label: "Shop All", href: "/products" },
          { label: "Resin Keychains", href: "/products?category=keychain" },
          {
            label: "Resin Nameplates",
            href: "/products?category=nameplate"
          },
          { label: "Photo Frames", href: "/products?category=photoframe" }
        ].map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: l.href,
            className: "text-sm text-muted-foreground hover:text-primary transition-smooth teal-underline",
            children: l.label
          }
        ) }, l.href)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-4 text-base", children: "Contact" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-3", children: [
          phone && /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2.5 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 15, className: "mt-0.5 shrink-0 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: telLink,
                className: "hover:text-primary transition-smooth",
                children: [
                  "+91 ",
                  phone
                ]
              }
            )
          ] }),
          whatsappNumber && /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2.5 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SiWhatsapp,
              {
                size: 15,
                className: "mt-0.5 shrink-0 text-primary"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: waLink,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "hover:text-primary transition-smooth",
                children: "WhatsApp Orders"
              }
            )
          ] }),
          email && /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2.5 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 15, className: "mt-0.5 shrink-0 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: `mailto:${email}`,
                className: "hover:text-primary transition-smooth",
                children: email
              }
            )
          ] }),
          address && /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2.5 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 15, className: "mt-0.5 shrink-0 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: address })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "© ",
        year,
        " ",
        brandName,
        ". All rights reserved."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-1", children: [
        "Built with ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { size: 11, className: "text-primary fill-primary" }),
        " ",
        "using",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: caffeineUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "hover:text-primary transition-smooth underline underline-offset-2",
            children: "caffeine.ai"
          }
        )
      ] })
    ] }) })
  ] });
}
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" }
];
const CATEGORIES = [
  { label: "Resin Keychains", href: "/products?category=keychain" },
  { label: "Resin Nameplates", href: "/products?category=nameplate" },
  { label: "Resin Photo Frames", href: "/products?category=photoframe" }
];
function Header() {
  var _a, _b;
  const [mobileOpen, setMobileOpen] = reactExports.useState(false);
  const [categoryOpen, setCategoryOpen] = reactExports.useState(false);
  const [scrolled, setScrolled] = reactExports.useState(false);
  const dropdownRef = reactExports.useRef(null);
  const { data: settings } = useSiteSettings();
  const brandName = (settings == null ? void 0 : settings.brandName) ?? "Seashine Creation";
  const tagline = (settings == null ? void 0 : settings.tagline) ?? "Turning memories into art";
  const logoUrl = (_b = (_a = settings == null ? void 0 : settings.logoImageId) == null ? void 0 : _a.getDirectURL) == null ? void 0 : _b.call(_a);
  reactExports.useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  reactExports.useEffect(() => {
    const close = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCategoryOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "header",
    {
      className: cn(
        "sticky top-0 z-50 bg-card transition-smooth",
        scrolled ? "border-b shadow-subtle" : "border-b border-transparent"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/",
              className: "flex items-center gap-3 group",
              "data-ocid": "header.logo.link",
              children: logoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: logoUrl,
                  alt: brandName,
                  className: "h-9 w-auto object-contain group-hover:opacity-85 transition-smooth"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col leading-none", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-lg sm:text-xl font-semibold text-primary tracking-wide group-hover:opacity-80 transition-smooth", children: brandName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-body text-muted-foreground tracking-widest uppercase", children: tagline })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "nav",
            {
              className: "hidden md:flex items-center gap-6",
              "aria-label": "Main navigation",
              children: [
                NAV_LINKS.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: link.href,
                    className: "teal-underline text-sm font-medium text-foreground hover:text-primary transition-smooth",
                    "data-ocid": `header.nav.${link.label.toLowerCase()}.link`,
                    children: link.label
                  },
                  link.href
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", ref: dropdownRef, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setCategoryOpen((v) => !v),
                      className: "teal-underline flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-smooth",
                      "aria-expanded": categoryOpen,
                      "data-ocid": "header.nav.categories.toggle",
                      children: [
                        "Categories",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          ChevronDown,
                          {
                            size: 14,
                            className: cn(
                              "transition-smooth",
                              categoryOpen && "rotate-180"
                            )
                          }
                        )
                      ]
                    }
                  ),
                  categoryOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 bg-card border rounded-lg shadow-elevated py-2 animate-fade-in", children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: cat.href,
                      onClick: () => setCategoryOpen(false),
                      className: "block px-4 py-2.5 text-sm text-foreground hover:bg-primary/5 hover:text-primary transition-smooth",
                      "data-ocid": `header.category.${cat.label.toLowerCase().replace(/\s/g, "_")}.link`,
                      children: cat.label
                    },
                    cat.href
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    asChild: true,
                    size: "sm",
                    className: "bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-5",
                    "data-ocid": "header.shop_now.button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", children: "Shop Now" })
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "md:hidden p-2 rounded-md hover:bg-muted transition-smooth",
              onClick: () => setMobileOpen((v) => !v),
              "aria-label": "Toggle menu",
              "data-ocid": "header.mobile_menu.toggle",
              children: mobileOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 22 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { size: 22 })
            }
          )
        ] }),
        mobileOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden bg-card border-t animate-slide-up", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "nav",
          {
            className: "max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1",
            "aria-label": "Mobile navigation",
            children: [
              NAV_LINKS.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: link.href,
                  onClick: () => setMobileOpen(false),
                  className: "block py-3 px-2 text-sm font-medium text-foreground hover:text-primary border-b border-border last:border-0 transition-smooth",
                  "data-ocid": `header.mobile.nav.${link.label.toLowerCase()}.link`,
                  children: link.label
                },
                link.href
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-1 border-b border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-2 py-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground", children: "Categories" }),
                CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: cat.href,
                    onClick: () => setMobileOpen(false),
                    className: "block py-2.5 px-4 text-sm text-foreground hover:text-primary transition-smooth",
                    "data-ocid": "header.mobile.category.link",
                    children: cat.label
                  },
                  cat.href
                ))
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/admin",
                  onClick: () => setMobileOpen(false),
                  className: "block py-3 px-2 text-xs text-muted-foreground hover:text-primary transition-smooth",
                  "data-ocid": "header.mobile.admin.link",
                  children: "Admin Panel"
                }
              )
            ]
          }
        ) })
      ]
    }
  );
}
const WHATSAPP_NUMBER = "919654939307";
function Layout({ children, hideFooter = false }) {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi! I'd like to place a custom order.")}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Header, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1", children }),
    !hideFooter && /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "a",
      {
        href: whatsappUrl,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": "Order on WhatsApp",
        className: "fixed bottom-6 right-5 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-primary shadow-elevated hover:scale-110 hover:shadow-card-hover transition-smooth group",
        "data-ocid": "whatsapp_float.button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SiWhatsapp, { size: 26, className: "text-white" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-full mr-3 whitespace-nowrap bg-foreground text-background text-xs font-medium px-2.5 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none", children: "Order on WhatsApp" })
        ]
      }
    )
  ] });
}
export {
  Heart as H,
  Layout as L,
  SiWhatsapp as S,
  SiRazorpay as a
};
