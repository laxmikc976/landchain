import { c as createLucideIcon, e as useParams, f as useRouter, a as useAuth, g as useParcel, h as useLandHistory, r as reactExports, j as jsxRuntimeExports, B as Button, i as Layers, k as ue, S as Skeleton, l as useCreatePaymentOrder, m as useInitiateCheckout, n as useConfirmPayment, o as useCreateContactRequest, U as User } from "./index-BeA6G48L.js";
import { B as Badge, m as motion, I as Input } from "./proxy-DdRBpbtY.js";
import { C as CircleCheckBig, S as ShieldCheck, a as ChevronRight, P as Phone, T as TriangleAlert, b as TransactionItem, D as Dialog, c as DialogContent, d as DialogHeader, e as DialogTitle, f as CircleX } from "./TransactionItem-Lhx0W6b2.js";
import { A as AnimatePresence, S as Separator, L as Label } from "./separator-CyeGJoUw.js";
import { T as Textarea } from "./textarea-C8f3_vse.js";
import { S as StatusBadge, M as MapPin, a as Maximize2 } from "./StatusBadge-C8_7pT9V.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$b = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$b);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$a = [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
];
const ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode$a);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$9 = [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
];
const Building2 = createLucideIcon("building-2", __iconNode$9);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$8 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$8);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$7 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$7);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
];
const Globe = createLucideIcon("globe", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
];
const Link2 = createLucideIcon("link-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
];
const Smartphone = createLucideIcon("smartphone", __iconNode);
function shortenPrincipal(text) {
  if (text.length <= 14) return text;
  return `${text.slice(0, 6)}…${text.slice(-4)}`;
}
function formatDate(timestamp) {
  const ms = Number(timestamp);
  const d = new Date(ms > 1e15 ? ms / 1e6 : ms);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function PriceTag({ amount }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-3xl font-display font-bold text-secondary", children: [
    amount.toLocaleString(),
    " ",
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-mono text-secondary/70", children: "TBK" })
  ] });
}
function DetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto max-w-6xl px-4 py-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-28" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-72 w-full rounded-2xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4 pt-2", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-xl" }, i)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 rounded-xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl" })
      ] })
    ] })
  ] });
}
function NotFound({ onBack }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "container mx-auto max-w-2xl px-4 py-24 flex flex-col items-center text-center space-y-5",
      "data-ocid": "land_detail.error_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl bg-destructive/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-10 h-10 text-destructive" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-bold text-foreground", children: "Parcel Not Found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-sm", children: "This land parcel doesn't exist in the registry, or may have been removed from the blockchain." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            className: "btn-primary",
            onClick: onBack,
            "data-ocid": "land_detail.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
              "Back to Marketplace"
            ]
          }
        )
      ]
    }
  );
}
function InfoCell({
  icon: Icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-4 flex flex-col gap-1.5 border border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground uppercase tracking-wider font-mono", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3.5 h-3.5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground font-display leading-snug", children: value })
  ] });
}
const INDIAN_BANKS = [
  "State Bank of India (SBI)",
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "Kotak Mahindra Bank",
  "Punjab National Bank (PNB)",
  "Bank of Baroda",
  "Canara Bank",
  "IndusInd Bank",
  "Yes Bank"
];
function StepDot({ active, done }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `w-2 h-2 rounded-full transition-all duration-300 ${done ? "bg-primary" : active ? "bg-secondary scale-125" : "bg-muted-foreground/30"}`
    }
  );
}
function PaymentMethodCard({
  method,
  selected,
  onSelect
}) {
  const configs = {
    card: {
      icon: CreditCard,
      label: "Credit / Debit Card",
      sublabel: "Visa, Mastercard, Amex",
      iconClass: "text-primary"
    },
    googlepay: {
      icon: Smartphone,
      label: "Google Pay",
      sublabel: "Pay with Google Pay",
      iconClass: "text-secondary"
    },
    upi: {
      icon: Smartphone,
      label: "PhonePe / UPI",
      sublabel: "Any UPI ID or app",
      iconClass: "text-chart-3"
    },
    netbanking: {
      icon: Building2,
      label: "Net Banking",
      sublabel: "All major Indian banks",
      iconClass: "text-chart-4"
    }
  };
  const config = configs[method];
  const Icon = config.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: onSelect,
      className: `w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 transition-all duration-200 text-left ${selected ? "border-primary bg-primary/5 ring-1 ring-primary/20" : "border-border bg-card hover:border-primary/40 hover:bg-primary/3"}`,
      "data-ocid": `payment.method_${method}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-9 h-9 rounded-lg bg-muted/60 flex items-center justify-center flex-shrink-0 ${selected ? "bg-primary/10" : ""}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-4.5 h-4.5 ${config.iconClass}` })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground", children: config.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: config.sublabel })
        ] }),
        selected && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5 text-primary-foreground" }) })
      ]
    }
  );
}
function PaymentModal({
  open,
  title,
  price,
  parcelId,
  onClose,
  onSuccess
}) {
  const [step, setStep] = reactExports.useState("select");
  const [selectedMethod, setSelectedMethod] = reactExports.useState("card");
  const [orderId, setOrderId] = reactExports.useState(null);
  const [sessionId, setSessionId] = reactExports.useState("");
  const [paymentIntentId, setPaymentIntentId] = reactExports.useState("");
  const [errorMsg, setErrorMsg] = reactExports.useState("");
  const [upiId, setUpiId] = reactExports.useState("");
  const [selectedBank, setSelectedBank] = reactExports.useState(INDIAN_BANKS[0]);
  const createOrder = useCreatePaymentOrder();
  const initiateCheckout = useInitiateCheckout();
  const confirmPayment = useConfirmPayment();
  const amountUsd = price / BigInt(100);
  function handleClose() {
    if (step === "processing") return;
    setStep("select");
    setOrderId(null);
    setSessionId("");
    setPaymentIntentId("");
    setErrorMsg("");
    setUpiId("");
    setSelectedBank(INDIAN_BANKS[0]);
    onClose();
  }
  async function launchStripeCheckout() {
    setStep("processing");
    try {
      const order = await createOrder.mutateAsync({ parcelId, amountUsd });
      setOrderId(order.id);
      const checkoutUrl = await initiateCheckout.mutateAsync(order.id);
      window.open(checkoutUrl, "_blank", "noopener,noreferrer");
      setStep("redirect");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Payment setup failed");
      setStep("error");
    }
  }
  function handleMethodContinue() {
    if (selectedMethod === "card" || selectedMethod === "googlepay" || selectedMethod === "netbanking") {
      setStep("review");
    } else {
      setStep("review");
    }
  }
  async function handleProceedToPayment() {
    if (selectedMethod === "upi") {
      if (!upiId.trim()) {
        ue.error("Please enter your UPI ID");
        return;
      }
      setStep("upi-pending");
      return;
    }
    await launchStripeCheckout();
  }
  async function handleConfirmPayment() {
    if (!orderId || !sessionId.trim() || !paymentIntentId.trim()) {
      ue.error(
        "Please fill in both Stripe IDs from your payment confirmation"
      );
      return;
    }
    setStep("processing");
    try {
      await confirmPayment.mutateAsync({
        orderId,
        stripePaymentIntentId: paymentIntentId.trim(),
        stripeCheckoutSessionId: sessionId.trim()
      });
      setStep("success");
      setTimeout(onSuccess, 800);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Payment confirmation failed"
      );
      setStep("error");
    }
  }
  const stripeSteps = ["review", "redirect", "confirm"];
  const stripeStepIdx = stripeSteps.indexOf(step);
  const methodLabel = {
    card: "Card",
    googlepay: "Google Pay",
    upi: "UPI",
    netbanking: "Net Banking"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && handleClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", "data-ocid": "payment.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-xl flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-5 h-5 text-primary" }),
      step === "success" ? "Payment Confirmed!" : step === "error" ? "Payment Failed" : step === "upi-pending" ? "UPI Payment Pending" : "Secure Checkout"
    ] }) }),
    (step === "review" || step === "redirect" || step === "confirm") && selectedMethod !== "upi" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 pt-1 pb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StepDot, { active: stripeStepIdx === 0, done: stripeStepIdx > 0 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px w-8 bg-border" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StepDot, { active: stripeStepIdx === 1, done: stripeStepIdx > 1 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px w-8 bg-border" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StepDot, { active: stripeStepIdx === 2, done: stripeStepIdx > 2 })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
      step === "select" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 12 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -12 },
          className: "space-y-3",
          "data-ocid": "payment.method_selection",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
              "Choose how you'd like to pay for",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: title })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", children: ["card", "googlepay", "upi", "netbanking"].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              PaymentMethodCard,
              {
                method: m,
                selected: selectedMethod === m,
                onSelect: () => setSelectedMethod(m)
              },
              m
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-lg px-3 py-2.5 mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4 text-primary flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                "All payments secured by",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Stripe" }),
                " ",
                "— PCI-compliant, bank-grade encryption"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  className: "flex-1",
                  onClick: handleClose,
                  "data-ocid": "payment.cancel_button",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  className: "btn-secondary flex-1 gap-2",
                  onClick: handleMethodContinue,
                  "data-ocid": "payment.method_continue_button",
                  children: [
                    "Continue with ",
                    methodLabel[selectedMethod],
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-4 h-4" })
                  ]
                }
              )
            ] })
          ]
        },
        "select"
      ),
      step === "review" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 12 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -12 },
          className: "space-y-4",
          "data-ocid": "payment.review_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "text-xs font-mono text-primary border-primary/30 bg-primary/5 gap-1",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-3 h-3" }),
                    methodLabel[selectedMethod]
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "text-xs text-muted-foreground hover:text-primary underline-offset-2 hover:underline",
                  onClick: () => setStep("select"),
                  "data-ocid": "payment.change_method_button",
                  children: "Change"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-4 space-y-3 border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Parcel" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground", children: title })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "TBK Price" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-lg font-display font-bold text-secondary", children: [
                  price.toLocaleString(),
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-secondary/70", children: "TBK" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "USD Equivalent" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-lg font-display font-bold text-primary", children: [
                  "$",
                  amountUsd.toLocaleString()
                ] })
              ] })
            ] }),
            selectedMethod === "upi" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "upi-id",
                  className: "text-xs font-mono text-muted-foreground uppercase tracking-wider",
                  children: "Your UPI ID"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "upi-id",
                  placeholder: "yourname@paytm / yourname@upi",
                  value: upiId,
                  onChange: (e) => setUpiId(e.target.value),
                  className: "font-mono text-sm",
                  "data-ocid": "payment.upi_id_input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Enter your UPI ID to initiate payment" })
            ] }),
            selectedMethod === "netbanking" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "bank-select",
                  className: "text-xs font-mono text-muted-foreground uppercase tracking-wider",
                  children: "Select Your Bank"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  id: "bank-select",
                  value: selectedBank,
                  onChange: (e) => setSelectedBank(e.target.value),
                  className: "w-full h-10 rounded-md border border-input bg-background px-3 text-sm font-body focus:outline-none focus:ring-2 focus:ring-primary/30",
                  "data-ocid": "payment.bank_select",
                  children: INDIAN_BANKS.map((bank) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: bank, children: bank }, bank))
                }
              )
            ] }),
            selectedMethod === "googlepay" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 bg-muted/40 border border-border rounded-xl p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "w-4 h-4 text-secondary mt-0.5 flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed", children: [
                "You'll be redirected to a secure Stripe checkout that supports Google Pay. Tap",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: '"Google Pay"' }),
                " ",
                "on the Stripe page to complete payment with your Google account."
              ] })
            ] }),
            selectedMethod === "netbanking" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 bg-muted/40 border border-border rounded-xl p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-4 h-4 text-chart-4 mt-0.5 flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed", children: [
                "You'll be redirected to Stripe checkout which supports Indian net banking. Select",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: selectedBank }),
                " ",
                "on the payment page."
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed flex items-start gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-primary" }),
              selectedMethod === "upi" ? "A payment request will be sent to your UPI app. Ownership transfers after confirmation." : "You'll be redirected to Stripe's secure checkout. Ownership transfers automatically on confirmation."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  className: "flex-1",
                  onClick: () => setStep("select"),
                  "data-ocid": "payment.back_button",
                  children: "Back"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  className: "btn-secondary flex-1 gap-2",
                  onClick: handleProceedToPayment,
                  disabled: selectedMethod === "upi" && !upiId.trim(),
                  "data-ocid": "payment.proceed_button",
                  children: [
                    selectedMethod === "upi" ? "Confirm UPI Payment" : selectedMethod === "googlepay" ? "Pay with Google Pay" : selectedMethod === "netbanking" ? "Proceed to Net Banking" : "Pay with Stripe",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-4 h-4" })
                  ]
                }
              )
            ] })
          ]
        },
        "review"
      ),
      step === "processing" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          className: "flex flex-col items-center gap-4 py-8",
          "data-ocid": "payment.loading_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-16 h-16", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-full border-4 border-primary/20" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-full border-4 border-t-primary animate-spin" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "Setting up payment…" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Creating your secure checkout session" })
            ] })
          ]
        },
        "processing"
      ),
      step === "upi-pending" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 12 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -12 },
          className: "space-y-4",
          "data-ocid": "payment.upi_pending_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center text-center gap-4 py-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Smartphone, { className: "w-9 h-9 text-secondary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-lg", children: "Payment Request Sent" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-1 max-w-xs leading-relaxed", children: [
                  "A UPI payment request has been sent to",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-foreground", children: upiId }),
                  ". Please open your UPI app to approve the payment of",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-primary", children: [
                    "₹",
                    (Number(amountUsd) * 83).toLocaleString()
                  ] }),
                  "."
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-secondary/8 border border-secondary/20 rounded-xl px-4 py-3 flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-secondary mt-0.5 flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground font-display", children: "Payment Pending — Confirmation in Progress" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-relaxed", children: "We'll automatically verify the payment on our end. This usually takes 1–3 minutes. You'll receive a confirmation once ownership is transferred on-chain." })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  className: "flex-1",
                  onClick: handleClose,
                  "data-ocid": "payment.cancel_button",
                  children: "Close"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  className: "btn-primary flex-1",
                  onClick: handleClose,
                  "data-ocid": "payment.done_button",
                  children: "Done"
                }
              )
            ] })
          ]
        },
        "upi-pending"
      ),
      step === "redirect" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 12 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -12 },
          className: "space-y-4",
          "data-ocid": "payment.redirect_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 bg-secondary/10 border border-secondary/25 rounded-xl p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-5 h-5 text-secondary flex-shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground font-display", children: selectedMethod === "googlepay" ? "Google Pay checkout opened" : selectedMethod === "netbanking" ? "Net Banking checkout opened" : "Stripe checkout opened" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-relaxed", children: "Complete your payment in the checkout tab. Once paid, paste the Session ID and Payment Intent ID below to confirm on-chain ownership transfer." })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "session-id",
                    className: "text-xs font-mono text-muted-foreground uppercase tracking-wider",
                    children: "Stripe Checkout Session ID"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "session-id",
                    placeholder: "cs_live_...",
                    value: sessionId,
                    onChange: (e) => setSessionId(e.target.value),
                    className: "font-mono text-sm",
                    "data-ocid": "payment.session_id_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: "intent-id",
                    className: "text-xs font-mono text-muted-foreground uppercase tracking-wider",
                    children: "Payment Intent ID"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "intent-id",
                    placeholder: "pi_live_...",
                    value: paymentIntentId,
                    onChange: (e) => setPaymentIntentId(e.target.value),
                    className: "font-mono text-sm",
                    "data-ocid": "payment.intent_id_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed flex items-start gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-primary" }),
              "Find these IDs on your payment receipt or Stripe dashboard. Ownership is transferred only after on-chain confirmation."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  className: "flex-1",
                  onClick: handleClose,
                  "data-ocid": "payment.cancel_button",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  className: "btn-primary flex-1",
                  onClick: handleConfirmPayment,
                  disabled: !sessionId.trim() || !paymentIntentId.trim(),
                  "data-ocid": "payment.confirm_button",
                  children: "Confirm Ownership Transfer"
                }
              )
            ] })
          ]
        },
        "redirect"
      ),
      step === "success" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.9 },
          animate: { opacity: 1, scale: 1 },
          className: "flex flex-col items-center text-center gap-4 py-4",
          "data-ocid": "payment.success_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-9 h-9 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-lg", children: title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Payment confirmed. Ownership has been transferred to you and recorded permanently on the blockchain." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "gap-1.5 text-xs font-mono px-3 py-1.5 border-primary/30 text-primary",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-3.5 h-3.5" }),
                  "Transaction Confirmed On-Chain"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                className: "btn-primary w-full mt-2",
                onClick: handleClose,
                "data-ocid": "payment.close_button",
                children: "View Updated Ownership"
              }
            )
          ]
        },
        "success"
      ),
      step === "error" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.9 },
          animate: { opacity: 1, scale: 1 },
          className: "flex flex-col items-center text-center gap-4 py-4",
          "data-ocid": "payment.error_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-9 h-9 text-destructive" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-lg", children: "Payment Failed" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1 max-w-xs", children: errorMsg || "Something went wrong during payment processing." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 w-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  className: "flex-1",
                  onClick: handleClose,
                  "data-ocid": "payment.cancel_button",
                  children: "Close"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  className: "btn-primary flex-1",
                  onClick: () => setStep("select"),
                  "data-ocid": "payment.retry_button",
                  children: "Try Again"
                }
              )
            ] })
          ]
        },
        "error"
      )
    ] })
  ] }) });
}
function ContactModal({
  open,
  parcelId,
  parcelTitle,
  onClose
}) {
  const [name, setName] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [message, setMessage] = reactExports.useState(
    `Hi, I'm interested in ${parcelTitle} and would like to discuss a purchase. Please call me at your earliest convenience.`
  );
  const [sent, setSent] = reactExports.useState(false);
  const createContact = useCreateContactRequest();
  function handleClose() {
    if (createContact.isPending) return;
    setName("");
    setPhone("");
    setMessage(
      `Hi, I'm interested in ${parcelTitle} and would like to discuss a purchase. Please call me at your earliest convenience.`
    );
    setSent(false);
    onClose();
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    try {
      await createContact.mutateAsync({
        parcelId,
        buyerName: name.trim(),
        buyerPhone: phone.trim(),
        message: message.trim()
      });
      setSent(true);
      ue.success("Call request sent to the seller!");
    } catch {
      ue.error("Failed to send call request. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && handleClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", "data-ocid": "contact.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-xl flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-5 h-5 text-secondary" }),
      sent ? "Request Sent!" : "Request a Call"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: sent ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1 },
        className: "flex flex-col items-center text-center gap-4 py-4",
        "data-ocid": "contact.success_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-9 h-9 text-secondary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-lg", children: "Call Request Sent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-1", children: [
              "The seller has been notified. They'll reach out to ",
              phone,
              " ",
              "shortly."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              className: "btn-secondary w-full mt-2",
              onClick: handleClose,
              "data-ocid": "contact.close_button",
              children: "Done"
            }
          )
        ]
      },
      "sent"
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.form,
      {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0 },
        onSubmit: handleSubmit,
        className: "space-y-4",
        "data-ocid": "contact.form",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-secondary/8 border border-secondary/20 rounded-xl p-3 flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-secondary flex-shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed", children: [
              "Leave your name and phone number. The seller will contact you directly to discuss",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: parcelTitle }),
              "."
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "contact-name",
                className: "text-xs font-mono uppercase tracking-wider text-muted-foreground",
                children: "Your Name"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "contact-name",
                  placeholder: "Full name",
                  value: name,
                  onChange: (e) => setName(e.target.value),
                  className: "pl-9",
                  required: true,
                  "data-ocid": "contact.name_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "contact-phone",
                className: "text-xs font-mono uppercase tracking-wider text-muted-foreground",
                children: "Phone Number"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "contact-phone",
                  placeholder: "+1 (555) 000-0000",
                  type: "tel",
                  value: phone,
                  onChange: (e) => setPhone(e.target.value),
                  className: "pl-9",
                  required: true,
                  "data-ocid": "contact.phone_input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "contact-message",
                className: "text-xs font-mono uppercase tracking-wider text-muted-foreground",
                children: "Message (optional)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "contact-message",
                placeholder: "Any specific questions or details…",
                value: message,
                onChange: (e) => setMessage(e.target.value),
                rows: 3,
                className: "text-sm resize-none",
                "data-ocid": "contact.message_textarea"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                className: "flex-1",
                onClick: handleClose,
                disabled: createContact.isPending,
                "data-ocid": "contact.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                className: "btn-secondary flex-1 gap-2",
                disabled: createContact.isPending || !name.trim() || !phone.trim(),
                "data-ocid": "contact.submit_button",
                children: createContact.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 animate-spin" }),
                  "Sending…"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" }),
                  "Request Call"
                ] })
              }
            )
          ] })
        ]
      },
      "form"
    ) })
  ] }) });
}
function TransactionHistory({
  history,
  isLoading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-elevated p-5 space-y-4",
      "data-ocid": "land_detail.transaction_history.section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-base font-display font-semibold text-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 text-primary" }),
            "Immutable Ledger"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: "text-xs font-mono gap-1 border-primary/30 text-primary",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-3 h-3" }),
                "On-Chain"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "All ownership changes and transactions are permanently recorded and cannot be altered." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "space-y-3",
            "data-ocid": "land_detail.transaction_history.loading_state",
            children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-lg" }, i))
          }
        ) : history.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "py-6 text-center text-sm text-muted-foreground",
            "data-ocid": "land_detail.transaction_history.empty_state",
            children: "No transactions recorded yet."
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "land_detail.transaction_history.list", children: history.map((tx, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          TransactionItem,
          {
            transaction: tx,
            index: idx
          },
          `tx-${tx.id.toString()}`
        )) })
      ]
    }
  );
}
function LandDetailPage() {
  const { id } = useParams({ from: "/land/$id" });
  const router = useRouter();
  const { principalText, isAuthenticated, login } = useAuth();
  const parcelId = (() => {
    try {
      return BigInt(id);
    } catch {
      return void 0;
    }
  })();
  const {
    data: parcel,
    isLoading: parcelLoading,
    refetch: refetchParcel
  } = useParcel(parcelId);
  const { data: historyRaw = [], isLoading: historyLoading } = useLandHistory(parcelId);
  const [payModalOpen, setPayModalOpen] = reactExports.useState(false);
  const [contactModalOpen, setContactModalOpen] = reactExports.useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = reactExports.useState(false);
  const isOwner = parcel && principalText === parcel.owner.toText();
  const canBuy = (parcel == null ? void 0 : parcel.status) === "Available" && !isOwner;
  const canContact = (parcel == null ? void 0 : parcel.status) === "Available" && !isOwner;
  const sortedHistory = [...historyRaw].sort(
    (a, b) => Number(b.timestamp) - Number(a.timestamp)
  );
  function handleBack() {
    router.history.back();
  }
  function handleShare() {
    navigator.clipboard.writeText(window.location.href);
    ue.success("Link copied to clipboard!");
  }
  function handleBuyClick() {
    if (!isAuthenticated) {
      login();
      return;
    }
    setPayModalOpen(true);
  }
  function handleContactClick() {
    if (!isAuthenticated) {
      login();
      return;
    }
    setContactModalOpen(true);
  }
  function handlePaymentSuccess() {
    setPurchaseSuccess(true);
    setPayModalOpen(false);
    refetchParcel();
    ue.success("Land purchased! Ownership transferred on-chain.", {
      duration: 6e3
    });
  }
  if (parcelLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(DetailSkeleton, {});
  if (!parcel) return /* @__PURE__ */ jsxRuntimeExports.jsx(NotFound, { onBack: handleBack });
  const ownerText = parcel.owner.toText();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", "data-ocid": "land_detail.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto max-w-6xl px-4 pt-6 pb-2 flex items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "ghost",
            onClick: handleBack,
            className: "gap-1.5 text-muted-foreground hover:text-foreground",
            "data-ocid": "land_detail.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: "Marketplace" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: handleShare,
            className: "gap-1.5 text-xs",
            "data-ocid": "land_detail.share_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" }),
              "Share"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto max-w-6xl px-4 pb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full h-56 sm:h-72 md:h-96 rounded-2xl overflow-hidden bg-muted border border-border", children: [
        parcel.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: parcel.imageUrl,
            alt: parcel.title,
            className: "w-full h-full object-cover",
            loading: "eager"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full h-full flex flex-col items-center justify-center gap-3 bg-muted", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "w-16 h-16 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm font-mono", children: "No image available" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 left-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatusBadge,
          {
            status: parcel.status,
            className: "shadow-sm text-sm px-3 py-1.5"
          }
        ) }),
        purchaseSuccess && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-primary text-primary-foreground font-display px-4 py-2 text-base gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4" }),
          "You own this parcel"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg px-3 py-1.5 border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground", children: parcel.title }) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto max-w-6xl px-4 pb-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              className: "space-y-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-display font-bold text-foreground leading-tight", children: parcel.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: parcel.status })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: parcel.locationDescription })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PriceTag, { amount: parcel.price }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground font-mono bg-muted/50 border border-border rounded-lg px-3 py-2 w-fit", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-3.5 h-3.5 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Owner: " }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: shortenPrincipal(ownerText) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        navigator.clipboard.writeText(ownerText);
                        ue.success("Principal copied!");
                      },
                      className: "ml-1 text-muted-foreground hover:text-primary transition-colors",
                      "aria-label": "Copy owner principal",
                      "data-ocid": "land_detail.copy_owner_button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3 h-3" })
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.05 },
              className: "grid grid-cols-2 gap-3",
              "data-ocid": "land_detail.info_section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  InfoCell,
                  {
                    icon: MapPin,
                    label: "Location",
                    value: parcel.locationDescription
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  InfoCell,
                  {
                    icon: Globe,
                    label: "Coordinates",
                    value: `${parcel.latitude.toFixed(4)}°, ${parcel.longitude.toFixed(4)}°`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  InfoCell,
                  {
                    icon: Maximize2,
                    label: "Size",
                    value: `${parcel.sizeAcres} acres`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  InfoCell,
                  {
                    icon: Clock,
                    label: "Registered",
                    value: formatDate(parcel.registrationTimestamp)
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.1 },
              className: "space-y-3",
              "data-ocid": "land_detail.description_section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-display font-semibold text-foreground flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5 text-primary" }),
                  "Description"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed bg-muted/30 border border-border rounded-xl p-4", children: parcel.description })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.15 },
              className: "space-y-3",
              "data-ocid": "land_detail.documents_section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-display font-semibold text-foreground flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link2, { className: "w-5 h-5 text-primary" }),
                  "Documents"
                ] }),
                parcel.documents.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "bg-muted/30 border border-border rounded-xl p-5 text-center text-sm text-muted-foreground",
                    "data-ocid": "land_detail.documents.empty_state",
                    children: "No documents attached to this parcel yet."
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: parcel.documents.map((doc, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: doc,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "flex items-center gap-2.5 px-4 py-3 bg-card border border-border rounded-xl text-sm text-primary hover:bg-primary/5 transition-smooth",
                    "data-ocid": `land_detail.document_link.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 flex-shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate flex-1", children: doc }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3.5 h-3.5 flex-shrink-0 opacity-60" })
                    ]
                  }
                ) }, `doc-${parcel.id.toString()}-${idx}`)) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.2 },
              className: "lg:hidden",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                TransactionHistory,
                {
                  history: sortedHistory,
                  isLoading: historyLoading
                }
              )
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: canBuy && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0 },
              transition: { delay: 0.05 },
              className: "card-elevated p-5 space-y-4 border-primary/20",
              "data-ocid": "buy_land.section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono uppercase tracking-wider", children: "Asking Price" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(PriceTag, { amount: parcel.price })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono uppercase tracking-wider", children: "Payment Methods" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: [
                    { label: "Card", icon: CreditCard },
                    { label: "Google Pay", icon: Smartphone },
                    { label: "UPI", icon: Smartphone },
                    { label: "Net Banking", icon: Building2 }
                  ].map(({ label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "inline-flex items-center gap-1 text-[11px] font-mono px-2 py-1 bg-muted/60 border border-border rounded-md text-muted-foreground",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-3 h-3" }),
                        label
                      ]
                    },
                    label
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed flex items-start gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-primary" }),
                  "Purchase is recorded on an immutable blockchain ledger, providing permanent proof of ownership."
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    className: "btn-primary w-full gap-2",
                    onClick: handleBuyClick,
                    "data-ocid": "buy_land.primary_button",
                    children: isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4" }),
                      "Buy Now",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                    ] }) : "Connect Wallet to Buy"
                  }
                ),
                canContact && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    className: "w-full gap-2 border-secondary/40 text-secondary hover:bg-secondary/8 hover:text-secondary",
                    onClick: handleContactClick,
                    "data-ocid": "buy_land.contact_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" }),
                      "Request a Call"
                    ]
                  }
                )
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.1 },
              className: "card-elevated p-5 space-y-4",
              "data-ocid": "land_detail.blockchain_panel",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-display font-semibold text-foreground flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4 text-primary" }),
                  "Blockchain Record"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5 text-xs font-mono", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Parcel ID" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: parcel.id.toString() })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2 items-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Status" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: parcel.status })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Current Owner" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground break-all leading-relaxed", children: ownerText })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Registered" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: formatDate(parcel.registrationTimestamp) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Tx Count" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold", children: historyRaw.length })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.15 },
              className: "hidden lg:block",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                TransactionHistory,
                {
                  history: sortedHistory,
                  isLoading: historyLoading
                }
              )
            }
          )
        ] })
      ] }) })
    ] }),
    parcel && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PaymentModal,
        {
          open: payModalOpen,
          title: parcel.title,
          price: parcel.price,
          parcelId: parcel.id,
          onClose: () => setPayModalOpen(false),
          onSuccess: handlePaymentSuccess
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ContactModal,
        {
          open: contactModalOpen,
          parcelId: parcel.id,
          parcelTitle: parcel.title,
          onClose: () => setContactModalOpen(false)
        }
      )
    ] })
  ] });
}
export {
  LandDetailPage
};
