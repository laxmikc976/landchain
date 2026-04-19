import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useRegisterParcel } from "../hooks/useBackend";

// ─── Types ────────────────────────────────────────────────────────────────────
interface FormData {
  title: string;
  description: string;
  locationDescription: string;
  latitude: string;
  longitude: string;
  sizeAcres: string;
  price: string;
  documents: string[];
}

type FieldKey = keyof Omit<FormData, "documents">;
type FieldErrors = Partial<Record<FieldKey, string>>;

const INITIAL: FormData = {
  title: "",
  description: "",
  locationDescription: "",
  latitude: "",
  longitude: "",
  sizeAcres: "",
  price: "",
  documents: [""],
};

const STEPS = [
  { label: "Basic Info", icon: "📋" },
  { label: "Location", icon: "📍" },
  { label: "Details", icon: "📄" },
  { label: "Review", icon: "✅" },
];

// ─── Validation ───────────────────────────────────────────────────────────────
function validateStep(step: number, data: FormData): FieldErrors {
  const errors: FieldErrors = {};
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
    else if (size > 100000) errors.sizeAcres = "Cannot exceed 100,000 acres";
    if (!data.price) errors.price = "Price is required";
    else if (Number.isNaN(price) || price < 0)
      errors.price = "Must be a non-negative number";
  }
  return errors;
}

// ─── FieldError ───────────────────────────────────────────────────────────────
function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p
      data-ocid="register.field_error"
      className="text-xs text-destructive mt-1 flex items-center gap-1"
    >
      <span aria-hidden="true">⚠</span> {msg}
    </p>
  );
}

// ─── StepIndicator ────────────────────────────────────────────────────────────
function StepIndicator({ current }: { current: number }) {
  return (
    <div
      className="flex items-center justify-between mb-8"
      data-ocid="register.step_indicator"
      aria-label={`Step ${current + 1} of ${STEPS.length}: ${STEPS[current].label}`}
    >
      {STEPS.map((step, i) => (
        <div key={step.label} className="flex items-center flex-1">
          <div className="flex flex-col items-center gap-1">
            <motion.div
              animate={{ scale: i === current ? 1.1 : 1 }}
              transition={{ duration: 0.25 }}
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-display font-bold border-2 transition-smooth ${
                i <= current
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-muted text-muted-foreground"
              }`}
            >
              {i < current ? (
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              ) : (
                <span aria-hidden="true">{step.icon}</span>
              )}
            </motion.div>
            <span
              className={`text-xs font-body hidden sm:block ${
                i === current
                  ? "text-primary font-semibold"
                  : "text-muted-foreground"
              }`}
            >
              {step.label}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div className="flex-1 h-0.5 mx-2 relative overflow-hidden rounded-full bg-border">
              <motion.div
                className="absolute inset-y-0 left-0 bg-primary rounded-full"
                animate={{ width: i < current ? "100%" : "0%" }}
                transition={{ duration: 0.45, delay: 0.05 }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── BlockchainLoadingScreen ──────────────────────────────────────────────────
function BlockchainLoadingScreen() {
  const [phase, setPhase] = useState(0);
  const phases = [
    "Preparing transaction payload",
    "Broadcasting to blockchain",
    "Awaiting network consensus",
    "Writing immutable record",
  ];

  useEffect(() => {
    const id = setInterval(() => setPhase((p) => (p + 1) % 4), 950);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-16 px-6 text-center"
      data-ocid="register.loading_state"
      aria-live="polite"
      aria-label="Recording transaction to blockchain"
    >
      {/* Spinner rings */}
      <div className="relative w-24 h-24 mb-8">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-full border-4 border-primary/30"
            style={{ borderTopColor: "oklch(var(--primary))" }}
            animate={{ rotate: 360 }}
            transition={{
              duration: 1.2 + i * 0.35,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
              delay: i * 0.18,
            }}
          />
        ))}
        <div className="absolute inset-0 flex items-center justify-center text-2xl">
          ⛓️
        </div>
      </div>

      <h3 className="font-display font-bold text-xl text-foreground mb-2">
        Recording to Blockchain
      </h3>
      <AnimatePresence mode="wait">
        <motion.p
          key={phase}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
          className="text-muted-foreground font-body text-sm mb-5"
        >
          {phases[phase]}…
        </motion.p>
      </AnimatePresence>

      <div className="flex gap-2 flex-wrap justify-center">
        {["Immutable", "Decentralized", "Transparent"].map((tag) => (
          <Badge key={tag} variant="secondary" className="font-mono text-xs">
            {tag}
          </Badge>
        ))}
      </div>
    </motion.div>
  );
}

// ─── BlockchainSuccessScreen ──────────────────────────────────────────────────
function BlockchainSuccessScreen({
  parcelId,
  onViewParcel,
  onRegisterAnother,
}: {
  parcelId: bigint;
  onViewParcel: () => void;
  onRegisterAnother: () => void;
}) {
  const timestamp = new Date().toISOString();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="flex flex-col items-center justify-center py-10 px-4 text-center"
      data-ocid="register.success_state"
      aria-live="assertive"
      aria-label="Land registration confirmed"
    >
      {/* Animated checkmark */}
      <div className="relative mb-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 250,
            damping: 17,
            delay: 0.1,
          }}
          className="w-20 h-20 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center"
        >
          <svg
            className="w-10 h-10 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <motion.path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M5 13l4 4L19 7"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, delay: 0.38, ease: "easeOut" }}
            />
          </svg>
        </motion.div>
        {[
          { delay: 0.3, scale: 1.6 },
          { delay: 0.55, scale: 2.0 },
        ].map(({ delay, scale }) => (
          <motion.div
            key={`ripple-${delay}`}
            className="absolute inset-0 rounded-full border-2 border-primary/25"
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ scale, opacity: 0 }}
            transition={{
              duration: 1.3,
              repeat: Number.POSITIVE_INFINITY,
              delay,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="font-display font-bold text-2xl text-foreground mb-1"
      >
        Land Registered!
      </motion.h3>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65 }}
        className="text-muted-foreground text-sm mb-6 max-w-xs"
      >
        Your parcel is permanently recorded on the Internet Computer blockchain.
      </motion.p>

      {/* On-chain receipt */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75 }}
        className="w-full max-w-sm bg-muted/40 border border-border rounded-xl p-4 text-left mb-6 space-y-3"
      >
        <ReceiptRow
          label="Parcel ID"
          value={`#TB-${parcelId.toString()}`}
          primary
        />
        <Separator />
        <ReceiptRow label="Timestamp" value={timestamp} mono />
        <Separator />
        <ReceiptRow
          label="Network"
          value="Internet Computer"
          dotColor="bg-primary"
        />
        <Separator />
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground font-mono uppercase tracking-wide">
            Status
          </span>
          <Badge className="font-mono text-xs bg-primary/10 text-primary border border-primary/30">
            ✓ Confirmed
          </Badge>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="flex gap-3 flex-col sm:flex-row w-full max-w-sm"
      >
        <Button
          type="button"
          onClick={onViewParcel}
          className="btn-primary flex-1"
          data-ocid="register.view_parcel_button"
        >
          View Parcel
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onRegisterAnother}
          className="flex-1"
          data-ocid="register.register_another_button"
        >
          Register Another
        </Button>
      </motion.div>
    </motion.div>
  );
}

function ReceiptRow({
  label,
  value,
  primary,
  mono,
  dotColor,
}: {
  label: string;
  value: string;
  primary?: boolean;
  mono?: boolean;
  dotColor?: string;
}) {
  return (
    <div className="flex justify-between items-center gap-2">
      <span className="text-xs text-muted-foreground font-mono uppercase tracking-wide shrink-0">
        {label}
      </span>
      <span
        className={`text-right break-all ${
          primary
            ? "font-display font-bold text-primary text-sm"
            : mono
              ? "font-mono text-xs text-foreground"
              : "text-sm text-foreground flex items-center gap-1.5"
        }`}
      >
        {dotColor && (
          <span className={`w-2 h-2 rounded-full ${dotColor} inline-block`} />
        )}
        {value}
      </span>
    </div>
  );
}

// ─── ReviewRow ────────────────────────────────────────────────────────────────
function ReviewRow({
  label,
  value,
  multiline,
  highlight,
}: {
  label: string;
  value: string;
  multiline?: boolean;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex ${multiline ? "flex-col gap-0.5" : "justify-between items-center"} py-1`}
    >
      <span className="text-xs text-muted-foreground font-mono uppercase tracking-wide min-w-[90px]">
        {label}
      </span>
      <span
        className={`text-sm font-body break-words ${multiline ? "text-foreground/80" : "text-right"} ${
          highlight ? "font-display font-bold text-primary" : "text-foreground"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export function RegisterPage() {
  const { isAuthenticated, isLoading, login } = useAuth();
  const navigate = useNavigate();
  const register = useRegisterParcel();

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [data, setData] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [registeredId, setRegisteredId] = useState<bigint | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  const scrollTop = () =>
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  // ── Loading state ──────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div
        className="min-h-[70vh] flex items-center justify-center"
        data-ocid="register.loading_state"
        aria-label="Loading authentication"
      >
        <div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  // ── Auth gate ──────────────────────────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center"
        data-ocid="register.auth_gate"
      >
        <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-5 text-3xl">
          🔐
        </div>
        <h2 className="font-display font-bold text-2xl text-foreground mb-2">
          Authentication Required
        </h2>
        <p className="text-muted-foreground text-sm mb-6 max-w-xs">
          Sign in with Internet Identity to register land on the blockchain.
        </p>
        <Button
          type="button"
          onClick={login}
          className="btn-primary"
          data-ocid="register.login_button"
        >
          Sign in with Internet Identity
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="mt-3 text-muted-foreground text-sm"
          onClick={() => navigate({ to: "/" })}
          data-ocid="register.back_to_marketplace_button"
        >
          ← Back to Marketplace
        </Button>
      </motion.div>
    );
  }

  // ── Helpers ────────────────────────────────────────────────────────────────
  const update = (field: FieldKey, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const updateDoc = (i: number, val: string) =>
    setData((prev) => {
      const docs = [...prev.documents];
      docs[i] = val;
      return { ...prev, documents: docs };
    });

  const addDoc = () =>
    setData((prev) => ({ ...prev, documents: [...prev.documents, ""] }));

  const removeDoc = (i: number) =>
    setData((prev) => ({
      ...prev,
      documents: prev.documents.filter((_, idx) => idx !== i),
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
        price: BigInt(Math.floor(Number.parseFloat(data.price))),
      });
      setRegisteredId(result.id);
    } catch {
      // error surfaces via register.isError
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
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 36 : -36 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -36 : 36 }),
  };

  return (
    <div
      ref={topRef}
      className="min-h-screen bg-background py-8 px-4"
      data-ocid="register.page"
    >
      <div className="max-w-xl mx-auto">
        {/* Page header */}
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-foreground leading-tight">
              Register Land
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Tokenize your parcel on the blockchain
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-muted-foreground shrink-0"
            onClick={() => navigate({ to: "/" })}
            data-ocid="register.cancel_button"
          >
            ✕ Cancel
          </Button>
        </div>

        {/* Main card */}
        <div className="card-elevated p-5 sm:p-8 overflow-hidden">
          {/* Blockchain loading overlay */}
          {register.isPending && <BlockchainLoadingScreen />}

          {/* Success screen */}
          {!register.isPending && registeredId !== null && (
            <BlockchainSuccessScreen
              parcelId={registeredId}
              onViewParcel={() =>
                navigate({
                  to: "/land/$id",
                  params: { id: registeredId.toString() },
                })
              }
              onRegisterAnother={resetForm}
            />
          )}

          {/* Form steps */}
          {!register.isPending && registeredId === null && (
            <>
              <StepIndicator current={step} />

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={step}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.26, ease: "easeInOut" }}
                >
                  {/* ── Step 0: Basic Info ───────────────────────────────── */}
                  {step === 0 && (
                    <div
                      className="space-y-5"
                      data-ocid="register.step_basic_info"
                    >
                      <div className="mb-3">
                        <h2 className="font-display font-semibold text-lg text-foreground">
                          Basic Information
                        </h2>
                        <p className="text-muted-foreground text-sm">
                          Name and describe your land parcel.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="reg-title"
                          className="font-display font-medium"
                        >
                          Land Title{" "}
                          <span className="text-destructive" aria-hidden="true">
                            *
                          </span>
                        </Label>
                        <Input
                          id="reg-title"
                          data-ocid="register.title_input"
                          placeholder="e.g. Greenwood Plot #1, Riverside Estate"
                          value={data.title}
                          onChange={(e) => update("title", e.target.value)}
                          aria-invalid={!!errors.title}
                          aria-describedby={
                            errors.title ? "title-error" : undefined
                          }
                          className={
                            errors.title
                              ? "border-destructive focus-visible:ring-destructive"
                              : ""
                          }
                        />
                        {errors.title && <FieldError msg={errors.title} />}
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="reg-desc"
                          className="font-display font-medium"
                        >
                          Description{" "}
                          <span className="text-destructive" aria-hidden="true">
                            *
                          </span>
                        </Label>
                        <Textarea
                          id="reg-desc"
                          data-ocid="register.description_textarea"
                          placeholder="Describe the land features, soil quality, access roads, zoning classification…"
                          value={data.description}
                          onChange={(e) =>
                            update("description", e.target.value)
                          }
                          rows={4}
                          aria-invalid={!!errors.description}
                          className={
                            errors.description
                              ? "border-destructive focus-visible:ring-destructive"
                              : ""
                          }
                        />
                        <FieldError msg={errors.description} />
                      </div>
                    </div>
                  )}

                  {/* ── Step 1: Location ─────────────────────────────────── */}
                  {step === 1 && (
                    <div
                      className="space-y-5"
                      data-ocid="register.step_location"
                    >
                      <div className="mb-3">
                        <h2 className="font-display font-semibold text-lg text-foreground">
                          Location Details
                        </h2>
                        <p className="text-muted-foreground text-sm">
                          Where is this parcel located?
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="reg-loc"
                          className="font-display font-medium"
                        >
                          Location Description{" "}
                          <span className="text-destructive" aria-hidden="true">
                            *
                          </span>
                        </Label>
                        <Input
                          id="reg-loc"
                          data-ocid="register.location_input"
                          placeholder="e.g. Greenwood District, Block 4, Lot 12"
                          value={data.locationDescription}
                          onChange={(e) =>
                            update("locationDescription", e.target.value)
                          }
                          aria-invalid={!!errors.locationDescription}
                          className={
                            errors.locationDescription
                              ? "border-destructive"
                              : ""
                          }
                        />
                        <FieldError msg={errors.locationDescription} />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label
                            htmlFor="reg-lat"
                            className="font-display font-medium"
                          >
                            Latitude{" "}
                            <span
                              className="text-destructive"
                              aria-hidden="true"
                            >
                              *
                            </span>
                          </Label>
                          <Input
                            id="reg-lat"
                            data-ocid="register.latitude_input"
                            type="number"
                            step="any"
                            placeholder="40.7128"
                            value={data.latitude}
                            onChange={(e) => update("latitude", e.target.value)}
                            aria-invalid={!!errors.latitude}
                            className={
                              errors.latitude ? "border-destructive" : ""
                            }
                          />
                          <FieldError msg={errors.latitude} />
                        </div>
                        <div className="space-y-2">
                          <Label
                            htmlFor="reg-lng"
                            className="font-display font-medium"
                          >
                            Longitude{" "}
                            <span
                              className="text-destructive"
                              aria-hidden="true"
                            >
                              *
                            </span>
                          </Label>
                          <Input
                            id="reg-lng"
                            data-ocid="register.longitude_input"
                            type="number"
                            step="any"
                            placeholder="-74.0060"
                            value={data.longitude}
                            onChange={(e) =>
                              update("longitude", e.target.value)
                            }
                            aria-invalid={!!errors.longitude}
                            className={
                              errors.longitude ? "border-destructive" : ""
                            }
                          />
                          <FieldError msg={errors.longitude} />
                        </div>
                      </div>

                      <div className="rounded-lg border border-border bg-muted/30 p-3 flex items-start gap-2">
                        <span className="text-base mt-0.5" aria-hidden="true">
                          🗺️
                        </span>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          GPS coordinates are permanently stored on-chain as
                          blockchain-verified location proof.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* ── Step 2: Documents & Pricing ──────────────────────── */}
                  {step === 2 && (
                    <div
                      className="space-y-5"
                      data-ocid="register.step_details"
                    >
                      <div className="mb-3">
                        <h2 className="font-display font-semibold text-lg text-foreground">
                          Pricing &amp; Documents
                        </h2>
                        <p className="text-muted-foreground text-sm">
                          Set valuation and attach supporting documents.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label
                            htmlFor="reg-size"
                            className="font-display font-medium"
                          >
                            Size (acres){" "}
                            <span
                              className="text-destructive"
                              aria-hidden="true"
                            >
                              *
                            </span>
                          </Label>
                          <Input
                            id="reg-size"
                            data-ocid="register.size_input"
                            type="number"
                            step="any"
                            min="0"
                            placeholder="1.5"
                            value={data.sizeAcres}
                            onChange={(e) =>
                              update("sizeAcres", e.target.value)
                            }
                            aria-invalid={!!errors.sizeAcres}
                            className={
                              errors.sizeAcres ? "border-destructive" : ""
                            }
                          />
                          <FieldError msg={errors.sizeAcres} />
                        </div>
                        <div className="space-y-2">
                          <Label
                            htmlFor="reg-price"
                            className="font-display font-medium"
                          >
                            Price (ICP){" "}
                            <span
                              className="text-destructive"
                              aria-hidden="true"
                            >
                              *
                            </span>
                          </Label>
                          <Input
                            id="reg-price"
                            data-ocid="register.price_input"
                            type="number"
                            step="any"
                            min="0"
                            placeholder="15000"
                            value={data.price}
                            onChange={(e) => update("price", e.target.value)}
                            aria-invalid={!!errors.price}
                            className={errors.price ? "border-destructive" : ""}
                          />
                          <FieldError msg={errors.price} />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Label className="font-display font-medium">
                            Document URLs
                          </Label>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={addDoc}
                            className="text-primary border-primary/40 text-xs h-7 px-3"
                            data-ocid="register.add_document_button"
                          >
                            + Add
                          </Button>
                        </div>
                        <div className="space-y-2">
                          {data.documents.map((doc, i) => (
                            <div
                              key={`doc-field-${doc || `empty-${i}`}`}
                              className="flex gap-2"
                            >
                              <Input
                                data-ocid={`register.document_input.${i + 1}`}
                                placeholder="https://ipfs.io/ipfs/… or https://docs.example.com/deed.pdf"
                                value={doc}
                                onChange={(e) => updateDoc(i, e.target.value)}
                                className="flex-1 text-sm"
                                aria-label={`Document URL ${i + 1}`}
                              />
                              {data.documents.length > 1 && (
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => removeDoc(i)}
                                  aria-label={`Remove document ${i + 1}`}
                                  className="text-muted-foreground hover:text-destructive shrink-0 h-10 w-10"
                                  data-ocid={`register.remove_document_button.${i + 1}`}
                                >
                                  ✕
                                </Button>
                              )}
                            </div>
                          ))}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Link to deeds, surveys, title documents, or
                          IPFS-stored files.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* ── Step 3: Review ───────────────────────────────────── */}
                  {step === 3 && (
                    <div className="space-y-5" data-ocid="register.step_review">
                      <div className="mb-3">
                        <h2 className="font-display font-semibold text-lg text-foreground">
                          Review &amp; Confirm
                        </h2>
                        <p className="text-muted-foreground text-sm">
                          Verify all details before writing to the blockchain.
                        </p>
                      </div>

                      <div className="bg-muted/30 border border-border rounded-xl divide-y divide-border overflow-hidden">
                        <div className="px-4 py-3">
                          <p className="text-xs font-mono text-muted-foreground uppercase tracking-wide mb-2">
                            📋 Basic Info
                          </p>
                          <ReviewRow label="Title" value={data.title} />
                          <ReviewRow
                            label="Description"
                            value={data.description}
                            multiline
                          />
                        </div>
                        <div className="px-4 py-3">
                          <p className="text-xs font-mono text-muted-foreground uppercase tracking-wide mb-2">
                            📍 Location
                          </p>
                          <ReviewRow
                            label="Address"
                            value={data.locationDescription}
                          />
                          <ReviewRow
                            label="Coordinates"
                            value={`${data.latitude}°N, ${data.longitude}°E`}
                          />
                        </div>
                        <div className="px-4 py-3">
                          <p className="text-xs font-mono text-muted-foreground uppercase tracking-wide mb-2">
                            📄 Details
                          </p>
                          <ReviewRow
                            label="Size"
                            value={`${data.sizeAcres} acres`}
                          />
                          <ReviewRow
                            label="Price"
                            value={`${data.price} ICP`}
                            highlight
                          />
                          {data.documents.filter(Boolean).length > 0 && (
                            <ReviewRow
                              label="Docs"
                              value={`${data.documents.filter(Boolean).length} attached`}
                            />
                          )}
                        </div>
                      </div>

                      {/* Immutability notice */}
                      <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 flex gap-3 items-start">
                        <span className="text-xl mt-0.5" aria-hidden="true">
                          ⛓️
                        </span>
                        <div>
                          <p className="font-display font-semibold text-sm text-foreground">
                            Immutable Blockchain Record
                          </p>
                          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                            Once confirmed, this registration is permanently
                            written to the Internet Computer and cannot be
                            altered or deleted.
                          </p>
                        </div>
                      </div>

                      {register.isError && (
                        <div
                          data-ocid="register.error_state"
                          role="alert"
                          className="rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive flex items-center gap-2"
                        >
                          <span aria-hidden="true">⚠</span> Transaction failed.
                          Please try again.
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Navigation buttons */}
              <div className="flex gap-3 mt-8 pt-5 border-t border-border">
                {step > 0 ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={goPrev}
                    className="flex-1"
                    data-ocid="register.back_button"
                  >
                    ← Back
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate({ to: "/" })}
                    className="flex-1 text-muted-foreground"
                    data-ocid="register.cancel_button"
                  >
                    Cancel
                  </Button>
                )}

                {step < STEPS.length - 1 ? (
                  <Button
                    type="button"
                    onClick={goNext}
                    className="btn-primary flex-1"
                    data-ocid="register.next_button"
                  >
                    Next →
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={handleSubmit}
                    disabled={register.isPending}
                    className="btn-primary flex-1"
                    data-ocid="register.submit_button"
                  >
                    Confirm &amp; Register
                  </Button>
                )}
              </div>
            </>
          )}
        </div>

        {/* Step progress label */}
        {!register.isPending && registeredId === null && (
          <p
            className="text-center text-xs text-muted-foreground mt-4 font-mono"
            aria-hidden="true"
          >
            Step {step + 1} of {STEPS.length} — {STEPS[step].label}
          </p>
        )}
      </div>
    </div>
  );
}
