import { a as useAuth, b as useNavigate, d as useRegisterParcel, r as reactExports, j as jsxRuntimeExports, B as Button } from "./index-BeA6G48L.js";
import { m as motion, I as Input, B as Badge } from "./proxy-DdRBpbtY.js";
import { A as AnimatePresence, L as Label, S as Separator } from "./separator-CyeGJoUw.js";
import { T as Textarea } from "./textarea-C8f3_vse.js";
const INITIAL = {
  title: "",
  description: "",
  locationDescription: "",
  latitude: "",
  longitude: "",
  sizeAcres: "",
  price: "",
  documents: [""]
};
const STEPS = [
  { label: "Basic Info", icon: "📋" },
  { label: "Location", icon: "📍" },
  { label: "Details", icon: "📄" },
  { label: "Review", icon: "✅" }
];
function validateStep(step, data) {
  const errors = {};
  if (step === 0) {
    if (!data.title.trim()) errors.title = "Title is required";
    else if (data.title.trim().length < 3)
      errors.title = "Title must be at least 3 characters";
    if (!data.description.trim())
      errors.description = "Description is required";
  }
  if (step === 1) {
    if (!data.locationDescription.trim())
      errors.locationDescription = "Location description is required";
    const lat = Number.parseFloat(data.latitude);
    const lng = Number.parseFloat(data.longitude);
    if (!data.latitude) errors.latitude = "Latitude is required";
    else if (Number.isNaN(lat) || lat < -90 || lat > 90)
      errors.latitude = "Must be between -90 and 90";
    if (!data.longitude) errors.longitude = "Longitude is required";
    else if (Number.isNaN(lng) || lng < -180 || lng > 180)
      errors.longitude = "Must be between -180 and 180";
  }
  if (step === 2) {
    const size = Number.parseFloat(data.sizeAcres);
    const price = Number.parseFloat(data.price);
    if (!data.sizeAcres) errors.sizeAcres = "Size is required";
    else if (Number.isNaN(size) || size <= 0)
      errors.sizeAcres = "Must be a positive number";
    else if (size > 1e5) errors.sizeAcres = "Cannot exceed 100,000 acres";
    if (!data.price) errors.price = "Price is required";
    else if (Number.isNaN(price) || price < 0)
      errors.price = "Must be a non-negative number";
  }
  return errors;
}
function FieldError({ msg }) {
  if (!msg) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "p",
    {
      "data-ocid": "register.field_error",
      className: "text-xs text-destructive mt-1 flex items-center gap-1",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", children: "⚠" }),
        " ",
        msg
      ]
    }
  );
}
function StepIndicator({ current }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex items-center justify-between mb-8",
      "data-ocid": "register.step_indicator",
      "aria-label": `Step ${current + 1} of ${STEPS.length}: ${STEPS[current].label}`,
      children: STEPS.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              animate: { scale: i === current ? 1.1 : 1 },
              transition: { duration: 0.25 },
              className: `w-10 h-10 rounded-full flex items-center justify-center text-sm font-display font-bold border-2 transition-smooth ${i <= current ? "border-primary bg-primary text-primary-foreground shadow-sm" : "border-border bg-muted text-muted-foreground"}`,
              children: i < current ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "svg",
                {
                  className: "w-5 h-5",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "path",
                    {
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      strokeWidth: 2.5,
                      d: "M5 13l4 4L19 7"
                    }
                  )
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", children: step.icon })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `text-xs font-body hidden sm:block ${i === current ? "text-primary font-semibold" : "text-muted-foreground"}`,
              children: step.label
            }
          )
        ] }),
        i < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-0.5 mx-2 relative overflow-hidden rounded-full bg-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "absolute inset-y-0 left-0 bg-primary rounded-full",
            animate: { width: i < current ? "100%" : "0%" },
            transition: { duration: 0.45, delay: 0.05 }
          }
        ) })
      ] }, step.label))
    }
  );
}
function BlockchainLoadingScreen() {
  const [phase, setPhase] = reactExports.useState(0);
  const phases = [
    "Preparing transaction payload",
    "Broadcasting to blockchain",
    "Awaiting network consensus",
    "Writing immutable record"
  ];
  reactExports.useEffect(() => {
    const id = setInterval(() => setPhase((p) => (p + 1) % 4), 950);
    return () => clearInterval(id);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.96 },
      animate: { opacity: 1, scale: 1 },
      className: "flex flex-col items-center justify-center py-16 px-6 text-center",
      "data-ocid": "register.loading_state",
      "aria-live": "polite",
      "aria-label": "Recording transaction to blockchain",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-24 h-24 mb-8", children: [
          [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute inset-0 rounded-full border-4 border-primary/30",
              style: { borderTopColor: "oklch(var(--primary))" },
              animate: { rotate: 360 },
              transition: {
                duration: 1.2 + i * 0.35,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
                delay: i * 0.18
              }
            },
            i
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center text-2xl", children: "⛓️" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-foreground mb-2", children: "Recording to Blockchain" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.p,
          {
            initial: { opacity: 0, y: 6 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -6 },
            transition: { duration: 0.3 },
            className: "text-muted-foreground font-body text-sm mb-5",
            children: [
              phases[phase],
              "…"
            ]
          },
          phase
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap justify-center", children: ["Immutable", "Decentralized", "Transparent"].map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "font-mono text-xs", children: tag }, tag)) })
      ]
    }
  );
}
function BlockchainSuccessScreen({
  parcelId,
  onViewParcel,
  onRegisterAnother
}) {
  const timestamp = (/* @__PURE__ */ new Date()).toISOString();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.45 },
      className: "flex flex-col items-center justify-center py-10 px-4 text-center",
      "data-ocid": "register.success_state",
      "aria-live": "assertive",
      "aria-label": "Land registration confirmed",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { scale: 0 },
              animate: { scale: 1 },
              transition: {
                type: "spring",
                stiffness: 250,
                damping: 17,
                delay: 0.1
              },
              className: "w-20 h-20 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "svg",
                {
                  className: "w-10 h-10 text-primary",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.path,
                    {
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      strokeWidth: 2.5,
                      d: "M5 13l4 4L19 7",
                      initial: { pathLength: 0 },
                      animate: { pathLength: 1 },
                      transition: { duration: 0.55, delay: 0.38, ease: "easeOut" }
                    }
                  )
                }
              )
            }
          ),
          [
            { delay: 0.3, scale: 1.6 },
            { delay: 0.55, scale: 2 }
          ].map(({ delay, scale }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "absolute inset-0 rounded-full border-2 border-primary/25",
              initial: { scale: 1, opacity: 0.5 },
              animate: { scale, opacity: 0 },
              transition: {
                duration: 1.3,
                repeat: Number.POSITIVE_INFINITY,
                delay,
                ease: "easeOut"
              }
            },
            `ripple-${delay}`
          ))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.h3,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.5 },
            className: "font-display font-bold text-2xl text-foreground mb-1",
            children: "Land Registered!"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.65 },
            className: "text-muted-foreground text-sm mb-6 max-w-xs",
            children: "Your parcel is permanently recorded on the Internet Computer blockchain."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.75 },
            className: "w-full max-w-sm bg-muted/40 border border-border rounded-xl p-4 text-left mb-6 space-y-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ReceiptRow,
                {
                  label: "Parcel ID",
                  value: `#TB-${parcelId.toString()}`,
                  primary: true
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptRow, { label: "Timestamp", value: timestamp, mono: true }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ReceiptRow,
                {
                  label: "Network",
                  value: "Internet Computer",
                  dotColor: "bg-primary"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono uppercase tracking-wide", children: "Status" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "font-mono text-xs bg-primary/10 text-primary border border-primary/30", children: "✓ Confirmed" })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: 0.9 },
            className: "flex gap-3 flex-col sm:flex-row w-full max-w-sm",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  onClick: onViewParcel,
                  className: "btn-primary flex-1",
                  "data-ocid": "register.view_parcel_button",
                  children: "View Parcel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  onClick: onRegisterAnother,
                  className: "flex-1",
                  "data-ocid": "register.register_another_button",
                  children: "Register Another"
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function ReceiptRow({
  label,
  value,
  primary,
  mono,
  dotColor
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono uppercase tracking-wide shrink-0", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: `text-right break-all ${primary ? "font-display font-bold text-primary text-sm" : mono ? "font-mono text-xs text-foreground" : "text-sm text-foreground flex items-center gap-1.5"}`,
        children: [
          dotColor && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-2 h-2 rounded-full ${dotColor} inline-block` }),
          value
        ]
      }
    )
  ] });
}
function ReviewRow({
  label,
  value,
  multiline,
  highlight
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `flex ${multiline ? "flex-col gap-0.5" : "justify-between items-center"} py-1`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono uppercase tracking-wide min-w-[90px]", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-sm font-body break-words ${multiline ? "text-foreground/80" : "text-right"} ${highlight ? "font-display font-bold text-primary" : "text-foreground"}`,
            children: value
          }
        )
      ]
    }
  );
}
function RegisterPage() {
  const { isAuthenticated, isLoading, login } = useAuth();
  const navigate = useNavigate();
  const register = useRegisterParcel();
  const [step, setStep] = reactExports.useState(0);
  const [direction, setDirection] = reactExports.useState(1);
  const [data, setData] = reactExports.useState(INITIAL);
  const [errors, setErrors] = reactExports.useState({});
  const [registeredId, setRegisteredId] = reactExports.useState(null);
  const topRef = reactExports.useRef(null);
  const scrollTop = () => {
    var _a;
    return (_a = topRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "min-h-[70vh] flex items-center justify-center",
        "data-ocid": "register.loading_state",
        "aria-label": "Loading authentication",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" })
      }
    );
  }
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        className: "min-h-[70vh] flex flex-col items-center justify-center px-4 text-center",
        "data-ocid": "register.auth_gate",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-5 text-3xl", children: "🔐" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Authentication Required" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6 max-w-xs", children: "Sign in with Internet Identity to register land on the blockchain." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              onClick: login,
              className: "btn-primary",
              "data-ocid": "register.login_button",
              children: "Sign in with Internet Identity"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "ghost",
              className: "mt-3 text-muted-foreground text-sm",
              onClick: () => navigate({ to: "/" }),
              "data-ocid": "register.back_to_marketplace_button",
              children: "← Back to Marketplace"
            }
          )
        ]
      }
    );
  }
  const update = (field, value) => {
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };
  const updateDoc = (i, val) => setData((prev) => {
    const docs = [...prev.documents];
    docs[i] = val;
    return { ...prev, documents: docs };
  });
  const addDoc = () => setData((prev) => ({ ...prev, documents: [...prev.documents, ""] }));
  const removeDoc = (i) => setData((prev) => ({
    ...prev,
    documents: prev.documents.filter((_, idx) => idx !== i)
  }));
  const goNext = () => {
    const errs = validateStep(step, data);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setDirection(1);
    setStep((s) => s + 1);
    scrollTop();
  };
  const goPrev = () => {
    setDirection(-1);
    setStep((s) => s - 1);
    scrollTop();
  };
  const handleSubmit = async () => {
    try {
      const result = await register.mutateAsync({
        title: data.title,
        description: data.description,
        locationDescription: data.locationDescription,
        latitude: Number.parseFloat(data.latitude),
        longitude: Number.parseFloat(data.longitude),
        sizeAcres: Number.parseFloat(data.sizeAcres),
        price: BigInt(Math.floor(Number.parseFloat(data.price)))
      });
      setRegisteredId(result.id);
    } catch {
    }
  };
  const resetForm = () => {
    setData(INITIAL);
    setErrors({});
    setStep(0);
    setDirection(1);
    setRegisteredId(null);
    register.reset();
  };
  const slideVariants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 36 : -36 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -36 : 36 })
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref: topRef,
      className: "min-h-screen bg-background py-8 px-4",
      "data-ocid": "register.page",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl sm:text-3xl text-foreground leading-tight", children: "Register Land" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Tokenize your parcel on the blockchain" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "ghost",
              size: "sm",
              className: "text-muted-foreground shrink-0",
              onClick: () => navigate({ to: "/" }),
              "data-ocid": "register.cancel_button",
              children: "✕ Cancel"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated p-5 sm:p-8 overflow-hidden", children: [
          register.isPending && /* @__PURE__ */ jsxRuntimeExports.jsx(BlockchainLoadingScreen, {}),
          !register.isPending && registeredId !== null && /* @__PURE__ */ jsxRuntimeExports.jsx(
            BlockchainSuccessScreen,
            {
              parcelId: registeredId,
              onViewParcel: () => navigate({
                to: "/land/$id",
                params: { id: registeredId.toString() }
              }),
              onRegisterAnother: resetForm
            }
          ),
          !register.isPending && registeredId === null && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { current: step }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", custom: direction, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                custom: direction,
                variants: slideVariants,
                initial: "enter",
                animate: "center",
                exit: "exit",
                transition: { duration: 0.26, ease: "easeInOut" },
                children: [
                  step === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "space-y-5",
                      "data-ocid": "register.step_basic_info",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Basic Information" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Name and describe your land parcel." })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Label,
                            {
                              htmlFor: "reg-title",
                              className: "font-display font-medium",
                              children: [
                                "Land Title",
                                " ",
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", "aria-hidden": "true", children: "*" })
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Input,
                            {
                              id: "reg-title",
                              "data-ocid": "register.title_input",
                              placeholder: "e.g. Greenwood Plot #1, Riverside Estate",
                              value: data.title,
                              onChange: (e) => update("title", e.target.value),
                              "aria-invalid": !!errors.title,
                              "aria-describedby": errors.title ? "title-error" : void 0,
                              className: errors.title ? "border-destructive focus-visible:ring-destructive" : ""
                            }
                          ),
                          errors.title && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.title })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Label,
                            {
                              htmlFor: "reg-desc",
                              className: "font-display font-medium",
                              children: [
                                "Description",
                                " ",
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", "aria-hidden": "true", children: "*" })
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Textarea,
                            {
                              id: "reg-desc",
                              "data-ocid": "register.description_textarea",
                              placeholder: "Describe the land features, soil quality, access roads, zoning classification…",
                              value: data.description,
                              onChange: (e) => update("description", e.target.value),
                              rows: 4,
                              "aria-invalid": !!errors.description,
                              className: errors.description ? "border-destructive focus-visible:ring-destructive" : ""
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.description })
                        ] })
                      ]
                    }
                  ),
                  step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "space-y-5",
                      "data-ocid": "register.step_location",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Location Details" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Where is this parcel located?" })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Label,
                            {
                              htmlFor: "reg-loc",
                              className: "font-display font-medium",
                              children: [
                                "Location Description",
                                " ",
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", "aria-hidden": "true", children: "*" })
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Input,
                            {
                              id: "reg-loc",
                              "data-ocid": "register.location_input",
                              placeholder: "e.g. Greenwood District, Block 4, Lot 12",
                              value: data.locationDescription,
                              onChange: (e) => update("locationDescription", e.target.value),
                              "aria-invalid": !!errors.locationDescription,
                              className: errors.locationDescription ? "border-destructive" : ""
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.locationDescription })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              Label,
                              {
                                htmlFor: "reg-lat",
                                className: "font-display font-medium",
                                children: [
                                  "Latitude",
                                  " ",
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "span",
                                    {
                                      className: "text-destructive",
                                      "aria-hidden": "true",
                                      children: "*"
                                    }
                                  )
                                ]
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                id: "reg-lat",
                                "data-ocid": "register.latitude_input",
                                type: "number",
                                step: "any",
                                placeholder: "40.7128",
                                value: data.latitude,
                                onChange: (e) => update("latitude", e.target.value),
                                "aria-invalid": !!errors.latitude,
                                className: errors.latitude ? "border-destructive" : ""
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.latitude })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              Label,
                              {
                                htmlFor: "reg-lng",
                                className: "font-display font-medium",
                                children: [
                                  "Longitude",
                                  " ",
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "span",
                                    {
                                      className: "text-destructive",
                                      "aria-hidden": "true",
                                      children: "*"
                                    }
                                  )
                                ]
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                id: "reg-lng",
                                "data-ocid": "register.longitude_input",
                                type: "number",
                                step: "any",
                                placeholder: "-74.0060",
                                value: data.longitude,
                                onChange: (e) => update("longitude", e.target.value),
                                "aria-invalid": !!errors.longitude,
                                className: errors.longitude ? "border-destructive" : ""
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.longitude })
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-muted/30 p-3 flex items-start gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base mt-0.5", "aria-hidden": "true", children: "🗺️" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "GPS coordinates are permanently stored on-chain as blockchain-verified location proof." })
                        ] })
                      ]
                    }
                  ),
                  step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "space-y-5",
                      "data-ocid": "register.step_details",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Pricing & Documents" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Set valuation and attach supporting documents." })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              Label,
                              {
                                htmlFor: "reg-size",
                                className: "font-display font-medium",
                                children: [
                                  "Size (acres)",
                                  " ",
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "span",
                                    {
                                      className: "text-destructive",
                                      "aria-hidden": "true",
                                      children: "*"
                                    }
                                  )
                                ]
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                id: "reg-size",
                                "data-ocid": "register.size_input",
                                type: "number",
                                step: "any",
                                min: "0",
                                placeholder: "1.5",
                                value: data.sizeAcres,
                                onChange: (e) => update("sizeAcres", e.target.value),
                                "aria-invalid": !!errors.sizeAcres,
                                className: errors.sizeAcres ? "border-destructive" : ""
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.sizeAcres })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              Label,
                              {
                                htmlFor: "reg-price",
                                className: "font-display font-medium",
                                children: [
                                  "Price (ICP)",
                                  " ",
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "span",
                                    {
                                      className: "text-destructive",
                                      "aria-hidden": "true",
                                      children: "*"
                                    }
                                  )
                                ]
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Input,
                              {
                                id: "reg-price",
                                "data-ocid": "register.price_input",
                                type: "number",
                                step: "any",
                                min: "0",
                                placeholder: "15000",
                                value: data.price,
                                onChange: (e) => update("price", e.target.value),
                                "aria-invalid": !!errors.price,
                                className: errors.price ? "border-destructive" : ""
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.price })
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display font-medium", children: "Document URLs" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Button,
                              {
                                type: "button",
                                variant: "outline",
                                size: "sm",
                                onClick: addDoc,
                                className: "text-primary border-primary/40 text-xs h-7 px-3",
                                "data-ocid": "register.add_document_button",
                                children: "+ Add"
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: data.documents.map((doc, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              className: "flex gap-2",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Input,
                                  {
                                    "data-ocid": `register.document_input.${i + 1}`,
                                    placeholder: "https://ipfs.io/ipfs/… or https://docs.example.com/deed.pdf",
                                    value: doc,
                                    onChange: (e) => updateDoc(i, e.target.value),
                                    className: "flex-1 text-sm",
                                    "aria-label": `Document URL ${i + 1}`
                                  }
                                ),
                                data.documents.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  Button,
                                  {
                                    type: "button",
                                    variant: "ghost",
                                    size: "icon",
                                    onClick: () => removeDoc(i),
                                    "aria-label": `Remove document ${i + 1}`,
                                    className: "text-muted-foreground hover:text-destructive shrink-0 h-10 w-10",
                                    "data-ocid": `register.remove_document_button.${i + 1}`,
                                    children: "✕"
                                  }
                                )
                              ]
                            },
                            `doc-field-${doc || `empty-${i}`}`
                          )) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Link to deeds, surveys, title documents, or IPFS-stored files." })
                        ] })
                      ]
                    }
                  ),
                  step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "register.step_review", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: "Review & Confirm" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Verify all details before writing to the blockchain." })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 border border-border rounded-xl divide-y divide-border overflow-hidden", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground uppercase tracking-wide mb-2", children: "📋 Basic Info" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewRow, { label: "Title", value: data.title }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          ReviewRow,
                          {
                            label: "Description",
                            value: data.description,
                            multiline: true
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground uppercase tracking-wide mb-2", children: "📍 Location" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          ReviewRow,
                          {
                            label: "Address",
                            value: data.locationDescription
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          ReviewRow,
                          {
                            label: "Coordinates",
                            value: `${data.latitude}°N, ${data.longitude}°E`
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground uppercase tracking-wide mb-2", children: "📄 Details" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          ReviewRow,
                          {
                            label: "Size",
                            value: `${data.sizeAcres} acres`
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          ReviewRow,
                          {
                            label: "Price",
                            value: `${data.price} ICP`,
                            highlight: true
                          }
                        ),
                        data.documents.filter(Boolean).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          ReviewRow,
                          {
                            label: "Docs",
                            value: `${data.documents.filter(Boolean).length} attached`
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-primary/30 bg-primary/5 p-4 flex gap-3 items-start", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl mt-0.5", "aria-hidden": "true", children: "⛓️" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground", children: "Immutable Blockchain Record" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: "Once confirmed, this registration is permanently written to the Internet Computer and cannot be altered or deleted." })
                      ] })
                    ] }),
                    register.isError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        "data-ocid": "register.error_state",
                        role: "alert",
                        className: "rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive flex items-center gap-2",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", children: "⚠" }),
                          " Transaction failed. Please try again."
                        ]
                      }
                    )
                  ] })
                ]
              },
              step
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-8 pt-5 border-t border-border", children: [
              step > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  onClick: goPrev,
                  className: "flex-1",
                  "data-ocid": "register.back_button",
                  children: "← Back"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  onClick: () => navigate({ to: "/" }),
                  className: "flex-1 text-muted-foreground",
                  "data-ocid": "register.cancel_button",
                  children: "Cancel"
                }
              ),
              step < STEPS.length - 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  onClick: goNext,
                  className: "btn-primary flex-1",
                  "data-ocid": "register.next_button",
                  children: "Next →"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  onClick: handleSubmit,
                  disabled: register.isPending,
                  className: "btn-primary flex-1",
                  "data-ocid": "register.submit_button",
                  children: "Confirm & Register"
                }
              )
            ] })
          ] })
        ] }),
        !register.isPending && registeredId === null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: "text-center text-xs text-muted-foreground mt-4 font-mono",
            "aria-hidden": "true",
            children: [
              "Step ",
              step + 1,
              " of ",
              STEPS.length,
              " — ",
              STEPS[step].label
            ]
          }
        )
      ] })
    }
  );
}
export {
  RegisterPage
};
