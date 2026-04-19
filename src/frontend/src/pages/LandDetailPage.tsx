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
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useParams, useRouter } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Building2,
  CheckCircle,
  ChevronRight,
  Clock,
  Copy,
  CreditCard,
  ExternalLink,
  FileText,
  Globe,
  Layers,
  Link2,
  Lock,
  MapPin,
  Maximize2,
  Phone,
  ShieldCheck,
  Smartphone,
  User,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { StatusBadge } from "../components/StatusBadge";
import { TransactionItem } from "../components/TransactionItem";
import { useAuth } from "../hooks/useAuth";
import {
  useConfirmPayment,
  useCreateContactRequest,
  useCreatePaymentOrder,
  useInitiateCheckout,
  useLandHistory,
  useParcel,
} from "../hooks/useBackend";
import type { OrderId, Transaction } from "../types";

// ─── Helpers ──────────────────────────────────────────────────────────────────
function shortenPrincipal(text: string): string {
  if (text.length <= 14) return text;
  return `${text.slice(0, 6)}…${text.slice(-4)}`;
}

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp);
  const d = new Date(ms > 1e15 ? ms / 1_000_000 : ms);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function PriceTag({ amount }: { amount: bigint }) {
  return (
    <span className="text-3xl font-display font-bold text-secondary">
      {amount.toLocaleString()}{" "}
      <span className="text-base font-mono text-secondary/70">TBK</span>
    </span>
  );
}

// ─── Loading Skeleton ─────────────────────────────────────────────────────────
function DetailSkeleton() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-8 space-y-6">
      <Skeleton className="h-6 w-28" />
      <Skeleton className="h-72 w-full rounded-2xl" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <div className="grid grid-cols-2 gap-4 pt-2">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-20 rounded-xl" />
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <Skeleton className="h-40 rounded-xl" />
          <Skeleton className="h-24 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

// ─── 404 Error state ──────────────────────────────────────────────────────────
function NotFound({ onBack }: { onBack: () => void }) {
  return (
    <div
      className="container mx-auto max-w-2xl px-4 py-24 flex flex-col items-center text-center space-y-5"
      data-ocid="land_detail.error_state"
    >
      <div className="w-20 h-20 rounded-2xl bg-destructive/10 flex items-center justify-center">
        <AlertTriangle className="w-10 h-10 text-destructive" />
      </div>
      <h2 className="text-2xl font-display font-bold text-foreground">
        Parcel Not Found
      </h2>
      <p className="text-muted-foreground max-w-sm">
        This land parcel doesn't exist in the registry, or may have been removed
        from the blockchain.
      </p>
      <Button
        type="button"
        className="btn-primary"
        onClick={onBack}
        data-ocid="land_detail.back_button"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Marketplace
      </Button>
    </div>
  );
}

// ─── Info grid cell ────────────────────────────────────────────────────────────
function InfoCell({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-muted/40 rounded-xl p-4 flex flex-col gap-1.5 border border-border">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground uppercase tracking-wider font-mono">
        <Icon className="w-3.5 h-3.5" />
        <span>{label}</span>
      </div>
      <p className="text-sm font-semibold text-foreground font-display leading-snug">
        {value}
      </p>
    </div>
  );
}

// ─── Payment types ────────────────────────────────────────────────────────────
type PaymentMethod = "card" | "googlepay" | "upi" | "netbanking";
type PaymentStep =
  | "select"
  | "review"
  | "processing"
  | "redirect"
  | "confirm"
  | "upi-pending"
  | "success"
  | "error";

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
  "Yes Bank",
];

function StepDot({ active, done }: { active: boolean; done: boolean }) {
  return (
    <div
      className={`w-2 h-2 rounded-full transition-all duration-300 ${
        done
          ? "bg-primary"
          : active
            ? "bg-secondary scale-125"
            : "bg-muted-foreground/30"
      }`}
    />
  );
}

// ─── Payment Method Card ──────────────────────────────────────────────────────
function PaymentMethodCard({
  method,
  selected,
  onSelect,
}: {
  method: PaymentMethod;
  selected: boolean;
  onSelect: () => void;
}) {
  const configs: Record<
    PaymentMethod,
    {
      icon: React.ElementType;
      label: string;
      sublabel: string;
      iconClass: string;
    }
  > = {
    card: {
      icon: CreditCard,
      label: "Credit / Debit Card",
      sublabel: "Visa, Mastercard, Amex",
      iconClass: "text-primary",
    },
    googlepay: {
      icon: Smartphone,
      label: "Google Pay",
      sublabel: "Pay with Google Pay",
      iconClass: "text-secondary",
    },
    upi: {
      icon: Smartphone,
      label: "PhonePe / UPI",
      sublabel: "Any UPI ID or app",
      iconClass: "text-chart-3",
    },
    netbanking: {
      icon: Building2,
      label: "Net Banking",
      sublabel: "All major Indian banks",
      iconClass: "text-chart-4",
    },
  };

  const config = configs[method];
  const Icon = config.icon;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 transition-all duration-200 text-left ${
        selected
          ? "border-primary bg-primary/5 ring-1 ring-primary/20"
          : "border-border bg-card hover:border-primary/40 hover:bg-primary/3"
      }`}
      data-ocid={`payment.method_${method}`}
    >
      <div
        className={`w-9 h-9 rounded-lg bg-muted/60 flex items-center justify-center flex-shrink-0 ${selected ? "bg-primary/10" : ""}`}
      >
        <Icon className={`w-4.5 h-4.5 ${config.iconClass}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-display font-semibold text-foreground">
          {config.label}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          {config.sublabel}
        </p>
      </div>
      {selected && (
        <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
          <CheckCircle className="w-3.5 h-3.5 text-primary-foreground" />
        </div>
      )}
    </button>
  );
}

// ─── Payment Modal ─────────────────────────────────────────────────────────────
interface PaymentModalProps {
  open: boolean;
  title: string;
  price: bigint;
  parcelId: bigint;
  onClose: () => void;
  onSuccess: () => void;
}

function PaymentModal({
  open,
  title,
  price,
  parcelId,
  onClose,
  onSuccess,
}: PaymentModalProps) {
  const [step, setStep] = useState<PaymentStep>("select");
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("card");
  const [orderId, setOrderId] = useState<OrderId | null>(null);
  const [sessionId, setSessionId] = useState("");
  const [paymentIntentId, setPaymentIntentId] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [upiId, setUpiId] = useState("");
  const [selectedBank, setSelectedBank] = useState(INDIAN_BANKS[0]);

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
    if (
      selectedMethod === "card" ||
      selectedMethod === "googlepay" ||
      selectedMethod === "netbanking"
    ) {
      setStep("review");
    } else {
      // UPI — show UPI input step directly
      setStep("review");
    }
  }

  async function handleProceedToPayment() {
    if (selectedMethod === "upi") {
      if (!upiId.trim()) {
        toast.error("Please enter your UPI ID");
        return;
      }
      setStep("upi-pending");
      return;
    }
    await launchStripeCheckout();
  }

  async function handleConfirmPayment() {
    if (!orderId || !sessionId.trim() || !paymentIntentId.trim()) {
      toast.error(
        "Please fill in both Stripe IDs from your payment confirmation",
      );
      return;
    }
    setStep("processing");
    try {
      await confirmPayment.mutateAsync({
        orderId,
        stripePaymentIntentId: paymentIntentId.trim(),
        stripeCheckoutSessionId: sessionId.trim(),
      });
      setStep("success");
      setTimeout(onSuccess, 800);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Payment confirmation failed",
      );
      setStep("error");
    }
  }

  const stripeSteps: PaymentStep[] = ["review", "redirect", "confirm"];
  const stripeStepIdx = stripeSteps.indexOf(step);

  const methodLabel: Record<PaymentMethod, string> = {
    card: "Card",
    googlepay: "Google Pay",
    upi: "UPI",
    netbanking: "Net Banking",
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent className="max-w-md" data-ocid="payment.dialog">
        <DialogHeader>
          <DialogTitle className="font-display text-xl flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary" />
            {step === "success"
              ? "Payment Confirmed!"
              : step === "error"
                ? "Payment Failed"
                : step === "upi-pending"
                  ? "UPI Payment Pending"
                  : "Secure Checkout"}
          </DialogTitle>
        </DialogHeader>

        {/* Step dots — only for stripe flow */}
        {(step === "review" || step === "redirect" || step === "confirm") &&
          selectedMethod !== "upi" && (
            <div className="flex items-center justify-center gap-2 pt-1 pb-2">
              <StepDot active={stripeStepIdx === 0} done={stripeStepIdx > 0} />
              <div className="h-px w-8 bg-border" />
              <StepDot active={stripeStepIdx === 1} done={stripeStepIdx > 1} />
              <div className="h-px w-8 bg-border" />
              <StepDot active={stripeStepIdx === 2} done={stripeStepIdx > 2} />
            </div>
          )}

        <AnimatePresence mode="wait">
          {/* ── Step 1: Select payment method ── */}
          {step === "select" && (
            <motion.div
              key="select"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="space-y-3"
              data-ocid="payment.method_selection"
            >
              <p className="text-sm text-muted-foreground">
                Choose how you'd like to pay for{" "}
                <span className="font-semibold text-foreground">{title}</span>
              </p>

              <div className="space-y-2.5">
                {(
                  ["card", "googlepay", "upi", "netbanking"] as PaymentMethod[]
                ).map((m) => (
                  <PaymentMethodCard
                    key={m}
                    method={m}
                    selected={selectedMethod === m}
                    onSelect={() => setSelectedMethod(m)}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2 bg-primary/5 border border-primary/20 rounded-lg px-3 py-2.5 mt-1">
                <ShieldCheck className="w-4 h-4 text-primary flex-shrink-0" />
                <p className="text-xs text-muted-foreground">
                  All payments secured by{" "}
                  <span className="font-semibold text-foreground">Stripe</span>{" "}
                  — PCI-compliant, bank-grade encryption
                </p>
              </div>

              <div className="flex gap-3 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={handleClose}
                  data-ocid="payment.cancel_button"
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  className="btn-secondary flex-1 gap-2"
                  onClick={handleMethodContinue}
                  data-ocid="payment.method_continue_button"
                >
                  Continue with {methodLabel[selectedMethod]}
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* ── Step 2: Review ── */}
          {step === "review" && (
            <motion.div
              key="review"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="space-y-4"
              data-ocid="payment.review_section"
            >
              {/* Selected method pill */}
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="text-xs font-mono text-primary border-primary/30 bg-primary/5 gap-1"
                >
                  <CreditCard className="w-3 h-3" />
                  {methodLabel[selectedMethod]}
                </Badge>
                <button
                  type="button"
                  className="text-xs text-muted-foreground hover:text-primary underline-offset-2 hover:underline"
                  onClick={() => setStep("select")}
                  data-ocid="payment.change_method_button"
                >
                  Change
                </button>
              </div>

              <div className="bg-muted/40 rounded-xl p-4 space-y-3 border border-border">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Parcel</span>
                  <span className="font-display font-semibold text-foreground">
                    {title}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    TBK Price
                  </span>
                  <span className="text-lg font-display font-bold text-secondary">
                    {price.toLocaleString()}{" "}
                    <span className="text-xs font-mono text-secondary/70">
                      TBK
                    </span>
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    USD Equivalent
                  </span>
                  <span className="text-lg font-display font-bold text-primary">
                    ${amountUsd.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* UPI ID input */}
              {selectedMethod === "upi" && (
                <div className="space-y-1.5">
                  <Label
                    htmlFor="upi-id"
                    className="text-xs font-mono text-muted-foreground uppercase tracking-wider"
                  >
                    Your UPI ID
                  </Label>
                  <Input
                    id="upi-id"
                    placeholder="yourname@paytm / yourname@upi"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="font-mono text-sm"
                    data-ocid="payment.upi_id_input"
                  />
                  <p className="text-xs text-muted-foreground">
                    Enter your UPI ID to initiate payment
                  </p>
                </div>
              )}

              {/* Net banking bank select */}
              {selectedMethod === "netbanking" && (
                <div className="space-y-1.5">
                  <Label
                    htmlFor="bank-select"
                    className="text-xs font-mono text-muted-foreground uppercase tracking-wider"
                  >
                    Select Your Bank
                  </Label>
                  <select
                    id="bank-select"
                    value={selectedBank}
                    onChange={(e) => setSelectedBank(e.target.value)}
                    className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm font-body focus:outline-none focus:ring-2 focus:ring-primary/30"
                    data-ocid="payment.bank_select"
                  >
                    {INDIAN_BANKS.map((bank) => (
                      <option key={bank} value={bank}>
                        {bank}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Google Pay info */}
              {selectedMethod === "googlepay" && (
                <div className="flex items-start gap-3 bg-muted/40 border border-border rounded-xl p-3">
                  <Smartphone className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    You'll be redirected to a secure Stripe checkout that
                    supports Google Pay. Tap{" "}
                    <span className="font-semibold text-foreground">
                      "Google Pay"
                    </span>{" "}
                    on the Stripe page to complete payment with your Google
                    account.
                  </p>
                </div>
              )}

              {/* Net banking info */}
              {selectedMethod === "netbanking" && (
                <div className="flex items-start gap-3 bg-muted/40 border border-border rounded-xl p-3">
                  <Building2 className="w-4 h-4 text-chart-4 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    You'll be redirected to Stripe checkout which supports
                    Indian net banking. Select{" "}
                    <span className="font-semibold text-foreground">
                      {selectedBank}
                    </span>{" "}
                    on the payment page.
                  </p>
                </div>
              )}

              <p className="text-xs text-muted-foreground leading-relaxed flex items-start gap-1.5">
                <Lock className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-primary" />
                {selectedMethod === "upi"
                  ? "A payment request will be sent to your UPI app. Ownership transfers after confirmation."
                  : "You'll be redirected to Stripe's secure checkout. Ownership transfers automatically on confirmation."}
              </p>

              <div className="flex gap-3 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => setStep("select")}
                  data-ocid="payment.back_button"
                >
                  Back
                </Button>
                <Button
                  type="button"
                  className="btn-secondary flex-1 gap-2"
                  onClick={handleProceedToPayment}
                  disabled={selectedMethod === "upi" && !upiId.trim()}
                  data-ocid="payment.proceed_button"
                >
                  {selectedMethod === "upi"
                    ? "Confirm UPI Payment"
                    : selectedMethod === "googlepay"
                      ? "Pay with Google Pay"
                      : selectedMethod === "netbanking"
                        ? "Proceed to Net Banking"
                        : "Pay with Stripe"}
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* ── Processing step ── */}
          {step === "processing" && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4 py-8"
              data-ocid="payment.loading_state"
            >
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
                <div className="absolute inset-0 rounded-full border-4 border-t-primary animate-spin" />
              </div>
              <div className="text-center">
                <p className="font-display font-semibold text-foreground">
                  Setting up payment…
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Creating your secure checkout session
                </p>
              </div>
            </motion.div>
          )}

          {/* ── UPI Pending step ── */}
          {step === "upi-pending" && (
            <motion.div
              key="upi-pending"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="space-y-4"
              data-ocid="payment.upi_pending_section"
            >
              <div className="flex flex-col items-center text-center gap-4 py-4">
                <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Smartphone className="w-9 h-9 text-secondary" />
                </div>
                <div>
                  <p className="font-display font-bold text-foreground text-lg">
                    Payment Request Sent
                  </p>
                  <p className="text-muted-foreground text-sm mt-1 max-w-xs leading-relaxed">
                    A UPI payment request has been sent to{" "}
                    <span className="font-mono font-semibold text-foreground">
                      {upiId}
                    </span>
                    . Please open your UPI app to approve the payment of{" "}
                    <span className="font-semibold text-primary">
                      ₹{(Number(amountUsd) * 83).toLocaleString()}
                    </span>
                    .
                  </p>
                </div>
              </div>

              <div className="bg-secondary/8 border border-secondary/20 rounded-xl px-4 py-3 flex items-start gap-3">
                <Clock className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-foreground font-display">
                    Payment Pending — Confirmation in Progress
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                    We'll automatically verify the payment on our end. This
                    usually takes 1–3 minutes. You'll receive a confirmation
                    once ownership is transferred on-chain.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={handleClose}
                  data-ocid="payment.cancel_button"
                >
                  Close
                </Button>
                <Button
                  type="button"
                  className="btn-primary flex-1"
                  onClick={handleClose}
                  data-ocid="payment.done_button"
                >
                  Done
                </Button>
              </div>
            </motion.div>
          )}

          {/* ── Redirect step ── */}
          {step === "redirect" && (
            <motion.div
              key="redirect"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="space-y-4"
              data-ocid="payment.redirect_section"
            >
              <div className="flex items-start gap-3 bg-secondary/10 border border-secondary/25 rounded-xl p-4">
                <ArrowUpRight className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground font-display">
                    {selectedMethod === "googlepay"
                      ? "Google Pay checkout opened"
                      : selectedMethod === "netbanking"
                        ? "Net Banking checkout opened"
                        : "Stripe checkout opened"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                    Complete your payment in the checkout tab. Once paid, paste
                    the Session ID and Payment Intent ID below to confirm
                    on-chain ownership transfer.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="session-id"
                    className="text-xs font-mono text-muted-foreground uppercase tracking-wider"
                  >
                    Stripe Checkout Session ID
                  </Label>
                  <Input
                    id="session-id"
                    placeholder="cs_live_..."
                    value={sessionId}
                    onChange={(e) => setSessionId(e.target.value)}
                    className="font-mono text-sm"
                    data-ocid="payment.session_id_input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="intent-id"
                    className="text-xs font-mono text-muted-foreground uppercase tracking-wider"
                  >
                    Payment Intent ID
                  </Label>
                  <Input
                    id="intent-id"
                    placeholder="pi_live_..."
                    value={paymentIntentId}
                    onChange={(e) => setPaymentIntentId(e.target.value)}
                    className="font-mono text-sm"
                    data-ocid="payment.intent_id_input"
                  />
                </div>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed flex items-start gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-primary" />
                Find these IDs on your payment receipt or Stripe dashboard.
                Ownership is transferred only after on-chain confirmation.
              </p>

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={handleClose}
                  data-ocid="payment.cancel_button"
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  className="btn-primary flex-1"
                  onClick={handleConfirmPayment}
                  disabled={!sessionId.trim() || !paymentIntentId.trim()}
                  data-ocid="payment.confirm_button"
                >
                  Confirm Ownership Transfer
                </Button>
              </div>
            </motion.div>
          )}

          {/* ── Success step ── */}
          {step === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center gap-4 py-4"
              data-ocid="payment.success_state"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <CheckCircle className="w-9 h-9 text-primary" />
              </div>
              <div>
                <p className="font-display font-bold text-foreground text-lg">
                  {title}
                </p>
                <p className="text-muted-foreground text-sm mt-1">
                  Payment confirmed. Ownership has been transferred to you and
                  recorded permanently on the blockchain.
                </p>
              </div>
              <Badge
                variant="outline"
                className="gap-1.5 text-xs font-mono px-3 py-1.5 border-primary/30 text-primary"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Transaction Confirmed On-Chain
              </Badge>
              <Button
                type="button"
                className="btn-primary w-full mt-2"
                onClick={handleClose}
                data-ocid="payment.close_button"
              >
                View Updated Ownership
              </Button>
            </motion.div>
          )}

          {/* ── Error step ── */}
          {step === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center gap-4 py-4"
              data-ocid="payment.error_state"
            >
              <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
                <XCircle className="w-9 h-9 text-destructive" />
              </div>
              <div>
                <p className="font-display font-bold text-foreground text-lg">
                  Payment Failed
                </p>
                <p className="text-muted-foreground text-sm mt-1 max-w-xs">
                  {errorMsg ||
                    "Something went wrong during payment processing."}
                </p>
              </div>
              <div className="flex gap-3 w-full">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={handleClose}
                  data-ocid="payment.cancel_button"
                >
                  Close
                </Button>
                <Button
                  type="button"
                  className="btn-primary flex-1"
                  onClick={() => setStep("select")}
                  data-ocid="payment.retry_button"
                >
                  Try Again
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}

// ─── Contact / Call Request Modal ─────────────────────────────────────────────
interface ContactModalProps {
  open: boolean;
  parcelId: bigint;
  parcelTitle: string;
  onClose: () => void;
}

function ContactModal({
  open,
  parcelId,
  parcelTitle,
  onClose,
}: ContactModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(
    `Hi, I'm interested in ${parcelTitle} and would like to discuss a purchase. Please call me at your earliest convenience.`,
  );
  const [sent, setSent] = useState(false);

  const createContact = useCreateContactRequest();

  function handleClose() {
    if (createContact.isPending) return;
    setName("");
    setPhone("");
    setMessage(
      `Hi, I'm interested in ${parcelTitle} and would like to discuss a purchase. Please call me at your earliest convenience.`,
    );
    setSent(false);
    onClose();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    try {
      await createContact.mutateAsync({
        parcelId,
        buyerName: name.trim(),
        buyerPhone: phone.trim(),
        message: message.trim(),
      });
      setSent(true);
      toast.success("Call request sent to the seller!");
    } catch {
      toast.error("Failed to send call request. Please try again.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent className="max-w-md" data-ocid="contact.dialog">
        <DialogHeader>
          <DialogTitle className="font-display text-xl flex items-center gap-2">
            <Phone className="w-5 h-5 text-secondary" />
            {sent ? "Request Sent!" : "Request a Call"}
          </DialogTitle>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div
              key="sent"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center gap-4 py-4"
              data-ocid="contact.success_state"
            >
              <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center">
                <CheckCircle className="w-9 h-9 text-secondary" />
              </div>
              <div>
                <p className="font-display font-bold text-foreground text-lg">
                  Call Request Sent
                </p>
                <p className="text-muted-foreground text-sm mt-1">
                  The seller has been notified. They'll reach out to {phone}{" "}
                  shortly.
                </p>
              </div>
              <Button
                type="button"
                className="btn-secondary w-full mt-2"
                onClick={handleClose}
                data-ocid="contact.close_button"
              >
                Done
              </Button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-4"
              data-ocid="contact.form"
            >
              <div className="bg-secondary/8 border border-secondary/20 rounded-xl p-3 flex items-start gap-3">
                <Phone className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Leave your name and phone number. The seller will contact you
                  directly to discuss{" "}
                  <span className="text-foreground font-semibold">
                    {parcelTitle}
                  </span>
                  .
                </p>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="contact-name"
                  className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
                >
                  Your Name
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="contact-name"
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-9"
                    required
                    data-ocid="contact.name_input"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="contact-phone"
                  className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
                >
                  Phone Number
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="contact-phone"
                    placeholder="+1 (555) 000-0000"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="pl-9"
                    required
                    data-ocid="contact.phone_input"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="contact-message"
                  className="text-xs font-mono uppercase tracking-wider text-muted-foreground"
                >
                  Message (optional)
                </Label>
                <Textarea
                  id="contact-message"
                  placeholder="Any specific questions or details…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  className="text-sm resize-none"
                  data-ocid="contact.message_textarea"
                />
              </div>

              <div className="flex gap-3 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={handleClose}
                  disabled={createContact.isPending}
                  data-ocid="contact.cancel_button"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="btn-secondary flex-1 gap-2"
                  disabled={
                    createContact.isPending || !name.trim() || !phone.trim()
                  }
                  data-ocid="contact.submit_button"
                >
                  {createContact.isPending ? (
                    <span className="flex items-center gap-2">
                      <Clock className="w-4 h-4 animate-spin" />
                      Sending…
                    </span>
                  ) : (
                    <>
                      <Phone className="w-4 h-4" />
                      Request Call
                    </>
                  )}
                </Button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}

// ─── Transaction history panel ────────────────────────────────────────────────
function TransactionHistory({
  history,
  isLoading,
}: {
  history: Transaction[];
  isLoading: boolean;
}) {
  return (
    <div
      className="card-elevated p-5 space-y-4"
      data-ocid="land_detail.transaction_history.section"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-display font-semibold text-foreground flex items-center gap-2">
          <Lock className="w-4 h-4 text-primary" />
          Immutable Ledger
        </h2>
        <Badge
          variant="outline"
          className="text-xs font-mono gap-1 border-primary/30 text-primary"
        >
          <ShieldCheck className="w-3 h-3" />
          On-Chain
        </Badge>
      </div>
      <p className="text-xs text-muted-foreground">
        All ownership changes and transactions are permanently recorded and
        cannot be altered.
      </p>
      <Separator />

      {isLoading ? (
        <div
          className="space-y-3"
          data-ocid="land_detail.transaction_history.loading_state"
        >
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-14 w-full rounded-lg" />
          ))}
        </div>
      ) : history.length === 0 ? (
        <div
          className="py-6 text-center text-sm text-muted-foreground"
          data-ocid="land_detail.transaction_history.empty_state"
        >
          No transactions recorded yet.
        </div>
      ) : (
        <div data-ocid="land_detail.transaction_history.list">
          {history.map((tx, idx) => (
            <TransactionItem
              key={`tx-${tx.id.toString()}`}
              transaction={tx}
              index={idx}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export function LandDetailPage() {
  const { id } = useParams({ from: "/land/$id" });
  const router = useRouter();
  const { principalText, isAuthenticated, login } = useAuth();

  const parcelId = (() => {
    try {
      return BigInt(id);
    } catch {
      return undefined;
    }
  })();

  const {
    data: parcel,
    isLoading: parcelLoading,
    refetch: refetchParcel,
  } = useParcel(parcelId);
  const { data: historyRaw = [], isLoading: historyLoading } =
    useLandHistory(parcelId);

  const [payModalOpen, setPayModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  const isOwner = parcel && principalText === parcel.owner.toText();
  const canBuy = parcel?.status === "Available" && !isOwner;
  const canContact = parcel?.status === "Available" && !isOwner;

  const sortedHistory = [...historyRaw].sort(
    (a, b) => Number(b.timestamp) - Number(a.timestamp),
  );

  function handleBack() {
    router.history.back();
  }

  function handleShare() {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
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
    toast.success("Land purchased! Ownership transferred on-chain.", {
      duration: 6000,
    });
  }

  if (parcelLoading) return <DetailSkeleton />;
  if (!parcel) return <NotFound onBack={handleBack} />;

  const ownerText = parcel.owner.toText();

  return (
    <>
      <div className="bg-background min-h-screen" data-ocid="land_detail.page">
        {/* ── Top action bar ── */}
        <div className="container mx-auto max-w-6xl px-4 pt-6 pb-2 flex items-center justify-between gap-4">
          <Button
            type="button"
            variant="ghost"
            onClick={handleBack}
            className="gap-1.5 text-muted-foreground hover:text-foreground"
            data-ocid="land_detail.back_button"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Marketplace</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleShare}
            className="gap-1.5 text-xs"
            data-ocid="land_detail.share_button"
          >
            <Copy className="w-3.5 h-3.5" />
            Share
          </Button>
        </div>

        {/* ── Hero image ── */}
        <div className="container mx-auto max-w-6xl px-4 pb-6">
          <div className="relative w-full h-56 sm:h-72 md:h-96 rounded-2xl overflow-hidden bg-muted border border-border">
            {parcel.imageUrl ? (
              <img
                src={parcel.imageUrl}
                alt={parcel.title}
                className="w-full h-full object-cover"
                loading="eager"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-muted">
                <Layers className="w-16 h-16 text-muted-foreground/40" />
                <span className="text-muted-foreground text-sm font-mono">
                  No image available
                </span>
              </div>
            )}
            <div className="absolute top-4 left-4">
              <StatusBadge
                status={parcel.status}
                className="shadow-sm text-sm px-3 py-1.5"
              />
            </div>
            {purchaseSuccess && (
              <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                <Badge className="bg-primary text-primary-foreground font-display px-4 py-2 text-base gap-2">
                  <CheckCircle className="w-4 h-4" />
                  You own this parcel
                </Badge>
              </div>
            )}
            <div className="absolute bottom-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg px-3 py-1.5 border border-border">
              <span className="font-mono text-xs text-muted-foreground">
                {parcel.title}
              </span>
            </div>
          </div>
        </div>

        {/* ── Body grid ── */}
        <div className="container mx-auto max-w-6xl px-4 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* ── Left: main content ── */}
            <div className="lg:col-span-2 space-y-8">
              {/* Hero info */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <div className="flex flex-wrap items-start gap-3">
                  <h1 className="text-3xl font-display font-bold text-foreground leading-tight">
                    {parcel.title}
                  </h1>
                  <StatusBadge status={parcel.status} />
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>{parcel.locationDescription}</span>
                </div>
                <div className="pt-1">
                  <PriceTag amount={parcel.price} />
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono bg-muted/50 border border-border rounded-lg px-3 py-2 w-fit">
                  <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                  <span>Owner: </span>
                  <span className="text-foreground">
                    {shortenPrincipal(ownerText)}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(ownerText);
                      toast.success("Principal copied!");
                    }}
                    className="ml-1 text-muted-foreground hover:text-primary transition-colors"
                    aria-label="Copy owner principal"
                    data-ocid="land_detail.copy_owner_button"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                </div>
              </motion.div>

              {/* Info grid */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className="grid grid-cols-2 gap-3"
                data-ocid="land_detail.info_section"
              >
                <InfoCell
                  icon={MapPin}
                  label="Location"
                  value={parcel.locationDescription}
                />
                <InfoCell
                  icon={Globe}
                  label="Coordinates"
                  value={`${parcel.latitude.toFixed(4)}°, ${parcel.longitude.toFixed(4)}°`}
                />
                <InfoCell
                  icon={Maximize2}
                  label="Size"
                  value={`${parcel.sizeAcres} acres`}
                />
                <InfoCell
                  icon={Clock}
                  label="Registered"
                  value={formatDate(parcel.registrationTimestamp)}
                />
              </motion.div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="space-y-3"
                data-ocid="land_detail.description_section"
              >
                <h2 className="text-lg font-display font-semibold text-foreground flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Description
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed bg-muted/30 border border-border rounded-xl p-4">
                  {parcel.description}
                </p>
              </motion.div>

              {/* Documents */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="space-y-3"
                data-ocid="land_detail.documents_section"
              >
                <h2 className="text-lg font-display font-semibold text-foreground flex items-center gap-2">
                  <Link2 className="w-5 h-5 text-primary" />
                  Documents
                </h2>
                {parcel.documents.length === 0 ? (
                  <div
                    className="bg-muted/30 border border-border rounded-xl p-5 text-center text-sm text-muted-foreground"
                    data-ocid="land_detail.documents.empty_state"
                  >
                    No documents attached to this parcel yet.
                  </div>
                ) : (
                  <ul className="space-y-2">
                    {parcel.documents.map((doc, idx) => (
                      <li key={`doc-${parcel.id.toString()}-${idx}`}>
                        <a
                          href={doc}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2.5 px-4 py-3 bg-card border border-border rounded-xl text-sm text-primary hover:bg-primary/5 transition-smooth"
                          data-ocid={`land_detail.document_link.${idx + 1}`}
                        >
                          <FileText className="w-4 h-4 flex-shrink-0" />
                          <span className="truncate flex-1">{doc}</span>
                          <ExternalLink className="w-3.5 h-3.5 flex-shrink-0 opacity-60" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>

              {/* Transaction history — mobile only */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="lg:hidden"
              >
                <TransactionHistory
                  history={sortedHistory}
                  isLoading={historyLoading}
                />
              </motion.div>
            </div>

            {/* ── Right: sidebar ── */}
            <div className="space-y-5">
              {/* Buy + Contact section */}
              <AnimatePresence>
                {canBuy && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.05 }}
                    className="card-elevated p-5 space-y-4 border-primary/20"
                    data-ocid="buy_land.section"
                  >
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                        Asking Price
                      </p>
                      <PriceTag amount={parcel.price} />
                    </div>
                    <Separator />

                    {/* Payment methods preview */}
                    <div className="space-y-1.5">
                      <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                        Payment Methods
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { label: "Card", icon: CreditCard },
                          { label: "Google Pay", icon: Smartphone },
                          { label: "UPI", icon: Smartphone },
                          { label: "Net Banking", icon: Building2 },
                        ].map(({ label, icon: Icon }) => (
                          <span
                            key={label}
                            className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-1 bg-muted/60 border border-border rounded-md text-muted-foreground"
                          >
                            <Icon className="w-3 h-3" />
                            {label}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed flex items-start gap-2">
                      <Lock className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-primary" />
                      Purchase is recorded on an immutable blockchain ledger,
                      providing permanent proof of ownership.
                    </p>

                    {/* Buy button */}
                    <Button
                      type="button"
                      className="btn-primary w-full gap-2"
                      onClick={handleBuyClick}
                      data-ocid="buy_land.primary_button"
                    >
                      {isAuthenticated ? (
                        <>
                          <CreditCard className="w-4 h-4" />
                          Buy Now
                          <ChevronRight className="w-4 h-4" />
                        </>
                      ) : (
                        "Connect Wallet to Buy"
                      )}
                    </Button>

                    {/* Contact button */}
                    {canContact && (
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full gap-2 border-secondary/40 text-secondary hover:bg-secondary/8 hover:text-secondary"
                        onClick={handleContactClick}
                        data-ocid="buy_land.contact_button"
                      >
                        <Phone className="w-4 h-4" />
                        Request a Call
                      </Button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Blockchain record panel */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="card-elevated p-5 space-y-4"
                data-ocid="land_detail.blockchain_panel"
              >
                <h3 className="text-sm font-display font-semibold text-foreground flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  Blockchain Record
                </h3>
                <div className="space-y-2.5 text-xs font-mono">
                  <div className="flex justify-between gap-2">
                    <span className="text-muted-foreground">Parcel ID</span>
                    <span className="text-foreground">
                      {parcel.id.toString()}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between gap-2 items-center">
                    <span className="text-muted-foreground">Status</span>
                    <StatusBadge status={parcel.status} />
                  </div>
                  <Separator />
                  <div className="flex flex-col gap-1">
                    <span className="text-muted-foreground">Current Owner</span>
                    <span className="text-foreground break-all leading-relaxed">
                      {ownerText}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between gap-2">
                    <span className="text-muted-foreground">Registered</span>
                    <span className="text-foreground">
                      {formatDate(parcel.registrationTimestamp)}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between gap-2">
                    <span className="text-muted-foreground">Tx Count</span>
                    <span className="text-primary font-semibold">
                      {historyRaw.length}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Transaction history — desktop */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="hidden lg:block"
              >
                <TransactionHistory
                  history={sortedHistory}
                  isLoading={historyLoading}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Modals ── */}
      {parcel && (
        <>
          <PaymentModal
            open={payModalOpen}
            title={parcel.title}
            price={parcel.price}
            parcelId={parcel.id}
            onClose={() => setPayModalOpen(false)}
            onSuccess={handlePaymentSuccess}
          />
          <ContactModal
            open={contactModalOpen}
            parcelId={parcel.id}
            parcelTitle={parcel.title}
            onClose={() => setContactModalOpen(false)}
          />
        </>
      )}
    </>
  );
}
