import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  CheckCircle,
  ChevronRight,
  Coins,
  Edit2,
  Fingerprint,
  LayoutDashboard,
  ListX,
  LogIn,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Tag,
  Video,
  Wallet,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { JitsiCallModal } from "../components/JitsiCallModal";
import { ParcelCard } from "../components/ParcelCard";
import { TransactionItem } from "../components/TransactionItem";
import { useAuth } from "../hooks/useAuth";
import {
  useContactRequestsForMyParcels,
  useDelistLand,
  useLandHistory,
  useListLandForSale,
  useMyContactRequests,
  useMyParcels,
  useRespondContactRequest,
  useTransactions,
  useUpdateCallStatus,
  useUpdateUserProfile,
  useUserProfile,
} from "../hooks/useBackend";
import type {
  CallStatus,
  ContactRequest,
  ContactRequestStatus,
  LandParcel,
} from "../types";

// ─── Helpers ─────────────────────────────────────────────────────────────────
function shortenPrincipal(text: string): string {
  if (text.length <= 12) return text;
  return `${text.slice(0, 6)}…${text.slice(-4)}`;
}

function formatRelativeTime(timestamp: bigint): string {
  const ms = Number(timestamp);
  const now = Date.now();
  const diffMs = now - (ms > 1e15 ? ms / 1_000_000 : ms);
  const diffHrs = Math.floor(diffMs / 3600000);
  if (diffHrs < 1) return "Just now";
  if (diffHrs < 24) return `${diffHrs}h ago`;
  const diffDays = Math.floor(diffHrs / 24);
  if (diffDays === 1) return "Yesterday";
  return `${diffDays}d ago`;
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string | number;
  colorClass: string;
  ocid: string;
  badge?: number;
}
function StatCard({
  icon: Icon,
  label,
  value,
  colorClass,
  ocid,
  badge,
}: StatCardProps) {
  return (
    <Card className="card-elevated" data-ocid={ocid}>
      <CardContent className="p-5 flex items-center gap-4">
        <div className="relative flex-shrink-0">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClass}`}
          >
            <Icon className="w-5 h-5" />
          </div>
          {badge != null && badge > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center">
              {badge > 99 ? "99+" : badge}
            </span>
          )}
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground font-body truncate">
            {label}
          </p>
          <p className="text-2xl font-display font-bold text-foreground mt-0.5 truncate">
            {value}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Edit Profile Modal ────────────────────────────────────────────────────────
interface EditProfileModalProps {
  open: boolean;
  onClose: () => void;
  initialName: string;
  initialEmail: string;
}
function EditProfileModal({
  open,
  onClose,
  initialName,
  initialEmail,
}: EditProfileModalProps) {
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const update = useUpdateUserProfile();

  function handleSave() {
    update.mutate(
      { name, email },
      {
        onSuccess: () => {
          toast.success("Profile updated successfully");
          onClose();
        },
        onError: () => {
          toast.error("Failed to update profile");
        },
      },
    );
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md" data-ocid="edit_profile.dialog">
        <DialogHeader>
          <DialogTitle className="font-display">Edit Profile</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div className="space-y-1.5">
            <Label htmlFor="profile-name">Full Name</Label>
            <Input
              id="profile-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Rivera"
              data-ocid="edit_profile.name_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="profile-email">Email</Label>
            <Input
              id="profile-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@example.com"
              data-ocid="edit_profile.email_input"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onClose}
              data-ocid="edit_profile.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="flex-1 btn-primary"
              onClick={handleSave}
              disabled={update.isPending}
              data-ocid="edit_profile.save_button"
            >
              {update.isPending ? "Saving…" : "Save Changes"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── List for Sale Modal ──────────────────────────────────────────────────────
interface ListForSaleModalProps {
  parcel: LandParcel | null;
  onClose: () => void;
}
function ListForSaleModal({ parcel, onClose }: ListForSaleModalProps) {
  const [price, setPrice] = useState(parcel ? parcel.price.toString() : "");
  const listMutation = useListLandForSale();

  function handleList() {
    if (!parcel) return;
    const numPrice = Number(price);
    if (!numPrice || numPrice <= 0) {
      toast.error("Enter a valid price");
      return;
    }
    listMutation.mutate(
      { parcelId: parcel.id, price: BigInt(Math.floor(numPrice)) },
      {
        onSuccess: () => {
          toast.success(
            `${parcel.title} listed for ${numPrice.toLocaleString()} TBK`,
          );
          onClose();
        },
        onError: () => {
          toast.error("Failed to list parcel for sale");
        },
      },
    );
  }

  return (
    <Dialog open={!!parcel} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-sm" data-ocid="list_for_sale.dialog">
        <DialogHeader>
          <DialogTitle className="font-display flex items-center gap-2">
            <Tag className="w-4 h-4 text-secondary" />
            List for Sale
          </DialogTitle>
        </DialogHeader>
        {parcel && (
          <div className="space-y-4 pt-1">
            <p className="text-sm text-muted-foreground">
              Set a price for{" "}
              <span className="font-mono font-semibold text-foreground">
                {parcel.title}
              </span>
            </p>
            <div className="space-y-1.5">
              <Label htmlFor="sale-price">Price (TBK)</Label>
              <Input
                id="sale-price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="15000"
                min={1}
                data-ocid="list_for_sale.price_input"
              />
            </div>
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={onClose}
                data-ocid="list_for_sale.cancel_button"
              >
                Cancel
              </Button>
              <Button
                type="button"
                className="flex-1 btn-secondary"
                onClick={handleList}
                disabled={listMutation.isPending}
                data-ocid="list_for_sale.confirm_button"
              >
                {listMutation.isPending ? "Listing…" : "Confirm Listing"}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ─── Delist Confirm Modal ─────────────────────────────────────────────────────
interface DelistModalProps {
  parcel: LandParcel | null;
  onClose: () => void;
}
function DelistModal({ parcel, onClose }: DelistModalProps) {
  const delistMutation = useDelistLand();

  function handleDelist() {
    if (!parcel) return;
    delistMutation.mutate(parcel.id, {
      onSuccess: () => {
        toast.success(`${parcel.title} removed from marketplace`);
        onClose();
      },
      onError: () => {
        toast.error("Failed to delist parcel");
      },
    });
  }

  return (
    <Dialog open={!!parcel} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-sm" data-ocid="delist.dialog">
        <DialogHeader>
          <DialogTitle className="font-display flex items-center gap-2">
            <ListX className="w-4 h-4 text-destructive" />
            Delist Parcel
          </DialogTitle>
        </DialogHeader>
        {parcel && (
          <div className="space-y-4 pt-1">
            <p className="text-sm text-muted-foreground">
              Remove{" "}
              <span className="font-mono font-semibold text-foreground">
                {parcel.title}
              </span>{" "}
              from the marketplace? It will no longer be visible to buyers.
            </p>
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={onClose}
                data-ocid="delist.cancel_button"
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="destructive"
                className="flex-1"
                onClick={handleDelist}
                disabled={delistMutation.isPending}
                data-ocid="delist.confirm_button"
              >
                {delistMutation.isPending ? "Delisting…" : "Delist Parcel"}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ─── Parcel Action Card ───────────────────────────────────────────────────────
interface ParcelActionCardProps {
  parcel: LandParcel;
  index: number;
  onListForSale: (parcel: LandParcel) => void;
  onDelist: (parcel: LandParcel) => void;
}
function ParcelActionCard({
  parcel,
  index,
  onListForSale,
  onDelist,
}: ParcelActionCardProps) {
  return (
    <div className="relative" data-ocid={`my_parcels.item.${index + 1}`}>
      <ParcelCard parcel={parcel} index={index} />
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-card/95 backdrop-blur-sm border-t border-border flex gap-2">
        {parcel.status !== "Sold" && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="flex-1 text-xs h-8 border-secondary text-secondary hover:bg-secondary/10"
            onClick={(e) => {
              e.preventDefault();
              onListForSale(parcel);
            }}
            data-ocid={`my_parcels.list_button.${index + 1}`}
          >
            <Tag className="w-3 h-3 mr-1" />
            List for Sale
          </Button>
        )}
        {parcel.status === "Available" && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="flex-1 text-xs h-8 border-destructive text-destructive hover:bg-destructive/10"
            onClick={(e) => {
              e.preventDefault();
              onDelist(parcel);
            }}
            data-ocid={`my_parcels.delist_button.${index + 1}`}
          >
            <ListX className="w-3 h-3 mr-1" />
            Delist
          </Button>
        )}
      </div>
    </div>
  );
}

// ─── Skeleton Grid ────────────────────────────────────────────────────────────
function ParcelGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="rounded-lg overflow-hidden border border-border"
        >
          <Skeleton className="h-40 w-full" />
          <div className="p-4 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
            <Skeleton className="h-5 w-1/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Recent Activity Panel ────────────────────────────────────────────────────
interface RecentActivityProps {
  firstParcelId: bigint | undefined;
  isLoading: boolean;
}
function RecentActivity({ firstParcelId, isLoading }: RecentActivityProps) {
  const { data: parcelTx = [], isLoading: txLoading } =
    useLandHistory(firstParcelId);
  const { data: globalTx = [] } = useTransactions();

  const combined = [...parcelTx, ...globalTx]
    .filter(
      (tx, i, arr) =>
        arr.findIndex((t) => t.id.toString() === tx.id.toString()) === i,
    )
    .sort((a, b) => Number(b.timestamp) - Number(a.timestamp))
    .slice(0, 10);

  if (isLoading || txLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="w-9 h-9 rounded-lg flex-shrink-0" />
            <div className="flex-1 space-y-1.5">
              <Skeleton className="h-3 w-2/3" />
              <Skeleton className="h-3 w-1/2" />
            </div>
            <Skeleton className="w-16 h-6 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  if (!combined.length) {
    return (
      <div
        className="text-center py-10 text-muted-foreground"
        data-ocid="activity.empty_state"
      >
        <Activity className="w-10 h-10 mx-auto mb-3 opacity-30" />
        <p className="text-sm font-body">No recent activity found</p>
        <p className="text-xs mt-1">
          Transactions appear here once you register or buy land
        </p>
      </div>
    );
  }

  return (
    <div data-ocid="activity.list">
      {combined.map((tx, i) => (
        <TransactionItem
          key={`${tx.id.toString()}-${tx.parcelId.toString()}`}
          transaction={tx}
          index={i}
        />
      ))}
    </div>
  );
}

// ─── Call Status Badge ────────────────────────────────────────────────────────
function CallStatusBadge({ callStatus }: { callStatus?: CallStatus }) {
  if (!callStatus || callStatus === "NotStarted") {
    return (
      <Badge
        variant="outline"
        className="text-[10px] font-mono px-2 py-0 border-border text-muted-foreground"
        data-ocid="call_status.not_started_badge"
      >
        Call Not Started
      </Badge>
    );
  }
  if (callStatus === "Active") {
    return (
      <span
        className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold text-primary px-2 py-0.5 rounded-full border border-primary/30 bg-primary/5"
        data-ocid="call_status.active_badge"
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
        </span>
        In Progress
      </span>
    );
  }
  return (
    <Badge
      variant="outline"
      className="text-[10px] font-mono px-2 py-0 border-secondary/30 text-secondary bg-secondary/5"
      data-ocid="call_status.ended_badge"
    >
      Completed
    </Badge>
  );
}

// ─── Contact Request Status Badge ─────────────────────────────────────────────
function ContactStatusBadge({ status }: { status: ContactRequestStatus }) {
  const styles: Record<ContactRequestStatus, string> = {
    Pending: "bg-secondary/10 text-secondary border-secondary/30",
    Accepted: "bg-primary/10 text-primary border-primary/30",
    Declined: "bg-destructive/10 text-destructive border-destructive/30",
  };
  return (
    <Badge
      variant="outline"
      className={`text-xs font-mono px-2.5 py-0.5 ${styles[status]}`}
    >
      {status}
    </Badge>
  );
}

// ─── Received Request Card ─────────────────────────────────────────────────────
interface ReceivedRequestCardProps {
  request: ContactRequest;
  index: number;
  displayName: string;
}
function ReceivedRequestCard({
  request,
  index,
  displayName,
}: ReceivedRequestCardProps) {
  const respond = useRespondContactRequest();
  const updateCallStatus = useUpdateCallStatus();
  const [responding, setResponding] = useState<ContactRequestStatus | null>(
    null,
  );
  const [callOpen, setCallOpen] = useState(false);

  async function handleRespond(response: "Accepted" | "Declined") {
    setResponding(response);
    try {
      await respond.mutateAsync({
        requestId: request.id,
        accept: response === "Accepted",
      });
      toast.success(
        response === "Accepted"
          ? `Call request accepted. A call room is ready for ${request.buyerName}.`
          : "Request declined.",
      );
    } catch {
      toast.error("Failed to respond. Please try again.");
    } finally {
      setResponding(null);
    }
  }

  function handleJoinCall() {
    updateCallStatus.mutate({
      requestId: request.id,
      callStatus: "Active",
    });
    setCallOpen(true);
  }

  function handleCloseCall(durationSeconds: number) {
    setCallOpen(false);
    updateCallStatus.mutate({
      requestId: request.id,
      callStatus: "Ended",
      callDuration: BigInt(durationSeconds),
    });
    if (durationSeconds > 0) {
      toast.success(
        `Call ended. Duration: ${Math.floor(durationSeconds / 60)}m ${durationSeconds % 60}s`,
      );
    }
  }

  const callRoomId =
    request.callRoomId ?? `landchain-call-${request.id.toString()}`;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className="bg-card border border-border rounded-xl p-4 space-y-3"
        data-ocid={`contact_requests.received_item.${index + 1}`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
              <Phone className="w-4 h-4 text-secondary" />
            </div>
            <div className="min-w-0">
              <p className="font-display font-semibold text-foreground text-sm truncate">
                {request.buyerName}
              </p>
              <p className="text-xs text-muted-foreground font-mono">
                {request.buyerPhone}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1 flex-shrink-0">
            <ContactStatusBadge status={request.status} />
            <span className="text-[11px] text-muted-foreground font-mono">
              {formatRelativeTime(request.createdAt)}
            </span>
          </div>
        </div>

        {/* Parcel ref */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" />
          <span>
            Regarding:{" "}
            <span className="font-mono font-semibold text-foreground">
              {request.parcelTitle ?? `Parcel #${request.parcelId.toString()}`}
            </span>
          </span>
        </div>

        <Separator />

        {/* Message */}
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {request.message}
        </p>

        {/* Actions */}
        {request.status === "Pending" && (
          <div className="flex gap-2 pt-1">
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="flex-1 h-8 text-xs border-destructive/40 text-destructive hover:bg-destructive/10"
              onClick={() => handleRespond("Declined")}
              disabled={respond.isPending}
              data-ocid={`contact_requests.decline_button.${index + 1}`}
            >
              {responding === "Declined" ? (
                "Declining…"
              ) : (
                <>
                  <XCircle className="w-3.5 h-3.5 mr-1" />
                  Decline
                </>
              )}
            </Button>
            <Button
              type="button"
              size="sm"
              className="flex-1 h-8 text-xs btn-primary"
              onClick={() => handleRespond("Accepted")}
              disabled={respond.isPending}
              data-ocid={`contact_requests.accept_button.${index + 1}`}
            >
              {responding === "Accepted" ? (
                "Accepting…"
              ) : (
                <>
                  <CheckCircle className="w-3.5 h-3.5 mr-1" />
                  Accept
                </>
              )}
            </Button>
          </div>
        )}

        {/* Call section — shown when accepted */}
        {request.status === "Accepted" && (
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between gap-2">
              <CallStatusBadge callStatus={request.callStatus} />
              <Button
                type="button"
                size="sm"
                className="h-8 text-xs gap-1.5 bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 transition-smooth"
                onClick={handleJoinCall}
                data-ocid={`contact_requests.start_call_button.${index + 1}`}
              >
                <Video className="w-3.5 h-3.5" />
                {request.callStatus === "Ended" ? "Rejoin Call" : "Start Call"}
              </Button>
            </div>
            <p className="text-[11px] text-muted-foreground font-mono truncate">
              Room: {callRoomId}
            </p>
          </div>
        )}
      </motion.div>

      {/* Jitsi Call Modal */}
      <JitsiCallModal
        open={callOpen}
        roomId={callRoomId}
        displayName={displayName}
        requestId={request.id}
        callStatus={request.callStatus}
        onClose={handleCloseCall}
      />
    </>
  );
}

// ─── Sent Request Card ─────────────────────────────────────────────────────────
interface SentRequestCardProps {
  request: ContactRequest;
  index: number;
  displayName: string;
}
function SentRequestCard({
  request,
  index,
  displayName,
}: SentRequestCardProps) {
  const updateCallStatus = useUpdateCallStatus();
  const [callOpen, setCallOpen] = useState(false);

  function handleJoinCall() {
    updateCallStatus.mutate({
      requestId: request.id,
      callStatus: "Active",
    });
    setCallOpen(true);
  }

  function handleCloseCall(durationSeconds: number) {
    setCallOpen(false);
    updateCallStatus.mutate({
      requestId: request.id,
      callStatus: "Ended",
      callDuration: BigInt(durationSeconds),
    });
    if (durationSeconds > 0) {
      toast.success(
        `Call ended. Duration: ${Math.floor(durationSeconds / 60)}m ${durationSeconds % 60}s`,
      );
    }
  }

  const callRoomId =
    request.callRoomId ?? `landchain-call-${request.id.toString()}`;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className="bg-card border border-border rounded-xl p-4 space-y-3"
        data-ocid={`contact_requests.sent_item.${index + 1}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-4 h-4 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="font-display font-semibold text-foreground text-sm truncate">
                {request.parcelTitle ??
                  `Parcel #${request.parcelId.toString()}`}
              </p>
              <p className="text-[11px] text-muted-foreground font-mono">
                {formatRelativeTime(request.createdAt)}
              </p>
            </div>
          </div>
          <ContactStatusBadge status={request.status} />
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {request.message}
        </p>

        {request.status === "Accepted" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 bg-primary/5 border border-primary/20 rounded-lg px-3 py-2">
              <div className="flex items-center gap-2 min-w-0">
                <CheckCircle className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <p className="text-xs text-foreground">
                  Seller accepted — call room is ready!
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                className="h-7 text-xs gap-1.5 bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 transition-smooth flex-shrink-0"
                onClick={handleJoinCall}
                data-ocid={`contact_requests.join_call_button.${index + 1}`}
              >
                <Video className="w-3 h-3" />
                Join Call
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <CallStatusBadge callStatus={request.callStatus} />
            </div>
          </div>
        )}
      </motion.div>

      {/* Jitsi Call Modal */}
      <JitsiCallModal
        open={callOpen}
        roomId={callRoomId}
        displayName={displayName}
        requestId={request.id}
        callStatus={request.callStatus}
        onClose={handleCloseCall}
      />
    </>
  );
}

// ─── Contact Requests Tab ─────────────────────────────────────────────────────
function ContactRequestsTab({ displayName }: { displayName: string }) {
  const { data: received = [], isLoading: receivedLoading } =
    useContactRequestsForMyParcels();
  const { data: sent = [], isLoading: sentLoading } = useMyContactRequests();

  const pendingCount = received.filter((r) => r.status === "Pending").length;

  return (
    <div className="space-y-6" data-ocid="contact_requests.section">
      <Tabs defaultValue="received">
        <TabsList className="w-full sm:w-auto bg-card border border-border">
          <TabsTrigger
            value="received"
            className="flex-1 sm:flex-none gap-1.5 relative"
            data-ocid="contact_requests.received_tab"
          >
            <Phone className="w-3.5 h-3.5" />
            Received
            {pendingCount > 0 && (
              <span className="ml-1 min-w-[18px] h-[18px] px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center inline-flex">
                {pendingCount}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger
            value="sent"
            className="flex-1 sm:flex-none gap-1.5"
            data-ocid="contact_requests.sent_tab"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            My Requests
          </TabsTrigger>
        </TabsList>

        {/* Received tab */}
        <TabsContent value="received" className="mt-4 space-y-3">
          {receivedLoading ? (
            <div
              className="space-y-3"
              data-ocid="contact_requests.received.loading_state"
            >
              {[1, 2].map((i) => (
                <Skeleton key={i} className="h-36 w-full rounded-xl" />
              ))}
            </div>
          ) : received.length === 0 ? (
            <div
              className="text-center py-12 rounded-xl border-2 border-dashed border-border bg-card"
              data-ocid="contact_requests.received.empty_state"
            >
              <Phone className="w-10 h-10 mx-auto mb-3 text-muted-foreground/30" />
              <p className="font-display font-semibold text-foreground text-sm">
                No contact requests yet
              </p>
              <p className="text-xs text-muted-foreground mt-1 max-w-xs mx-auto">
                When buyers are interested in your parcels, their call requests
                will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {received.map((req, i) => (
                <ReceivedRequestCard
                  key={req.id.toString()}
                  request={req}
                  index={i}
                  displayName={displayName}
                />
              ))}
            </div>
          )}
        </TabsContent>

        {/* Sent tab */}
        <TabsContent value="sent" className="mt-4 space-y-3">
          {sentLoading ? (
            <div
              className="space-y-3"
              data-ocid="contact_requests.sent.loading_state"
            >
              {[1, 2].map((i) => (
                <Skeleton key={i} className="h-28 w-full rounded-xl" />
              ))}
            </div>
          ) : sent.length === 0 ? (
            <div
              className="text-center py-12 rounded-xl border-2 border-dashed border-border bg-card"
              data-ocid="contact_requests.sent.empty_state"
            >
              <MessageCircle className="w-10 h-10 mx-auto mb-3 text-muted-foreground/30" />
              <p className="font-display font-semibold text-foreground text-sm">
                No requests sent yet
              </p>
              <p className="text-xs text-muted-foreground mt-1 max-w-xs mx-auto">
                Browse the marketplace and use "Request a Call" on any parcel
                you're interested in.
              </p>
              <Link to="/">
                <Button
                  type="button"
                  className="btn-primary gap-2 mt-5"
                  size="sm"
                  data-ocid="contact_requests.browse_cta"
                >
                  Browse Marketplace
                  <ChevronRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {sent.map((req, i) => (
                <SentRequestCard
                  key={req.id.toString()}
                  request={req}
                  index={i}
                  displayName={displayName}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ─── Login Prompt ─────────────────────────────────────────────────────────────
function LoginPrompt({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Fingerprint className="w-10 h-10 text-primary" />
        </div>
        <h2 className="text-2xl font-display font-bold text-foreground mb-3">
          Authentication Required
        </h2>
        <p className="text-muted-foreground font-body mb-8 leading-relaxed">
          Connect your Internet Identity to access your personal dashboard,
          manage your land parcels, and view your blockchain transaction
          history.
        </p>
        <Button
          type="button"
          className="btn-primary gap-2"
          onClick={onLogin}
          data-ocid="dashboard.login_button"
        >
          <LogIn className="w-4 h-4" />
          Connect with Internet Identity
        </Button>
        <p className="text-xs text-muted-foreground mt-6">
          Your data is secured on the Internet Computer blockchain
        </p>
      </div>
    </div>
  );
}

// ─── Main Dashboard Page ──────────────────────────────────────────────────────
export function DashboardPage() {
  const {
    isAuthenticated,
    isLoading: authLoading,
    principalText,
    login,
  } = useAuth();
  const { data: profile, isLoading: profileLoading } =
    useUserProfile(principalText);
  const { data: myParcels = [], isLoading: parcelsLoading } =
    useMyParcels(principalText);
  const { data: receivedRequests = [] } = useContactRequestsForMyParcels();

  const registeredParcels = myParcels;
  const ownedParcels = myParcels.filter((p) => p.status !== "Sold");
  const totalPortfolioValue = ownedParcels.reduce(
    (sum, p) => sum + p.price,
    0n,
  );
  const pendingContactCount = receivedRequests.filter(
    (r) => r.status === "Pending",
  ).length;

  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [listForSaleParcel, setListForSaleParcel] = useState<LandParcel | null>(
    null,
  );
  const [delistParcel, setDelistParcel] = useState<LandParcel | null>(null);

  const displayName = profile?.name ?? (principalText ? "Anonymous User" : "");
  const displayEmail = profile?.email ?? "";

  if (authLoading) {
    return (
      <div
        className="container mx-auto px-4 py-10 space-y-6"
        data-ocid="dashboard.loading_state"
      >
        <Skeleton className="h-10 w-56" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Skeleton className="h-24 rounded-xl" />
          <Skeleton className="h-24 rounded-xl" />
          <Skeleton className="h-24 rounded-xl" />
        </div>
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPrompt onLogin={login} />;
  }

  return (
    <div className="min-h-screen bg-background" data-ocid="dashboard.page">
      {/* ── Profile Header ── */}
      <section className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <Avatar className="w-16 h-16 ring-4 ring-primary/20 flex-shrink-0">
              <AvatarFallback className="bg-primary/10 text-primary text-xl font-display font-bold">
                {displayName.slice(0, 2).toUpperCase() || "?"}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              {profileLoading ? (
                <div className="space-y-2">
                  <Skeleton className="h-6 w-40" />
                  <Skeleton className="h-4 w-64" />
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-xl sm:text-2xl font-display font-bold text-foreground truncate">
                      {displayName || "Unnamed User"}
                    </h1>
                    <Badge
                      variant="outline"
                      className="font-mono text-xs text-primary border-primary/30 bg-primary/5"
                    >
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                  </div>
                  {displayEmail && (
                    <p className="text-sm text-muted-foreground mt-0.5 truncate">
                      {displayEmail}
                    </p>
                  )}
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <Fingerprint className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                    <span
                      className="font-mono text-xs text-muted-foreground truncate"
                      data-ocid="dashboard.principal_id"
                    >
                      {principalText ? shortenPrincipal(principalText) : "—"}
                    </span>
                    <button
                      type="button"
                      className="text-xs text-primary hover:underline"
                      onClick={() => {
                        navigator.clipboard.writeText(principalText ?? "");
                        toast.success("Principal ID copied");
                      }}
                      data-ocid="dashboard.copy_principal_button"
                    >
                      Copy
                    </button>
                  </div>
                </>
              )}
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="gap-2 self-start sm:self-center flex-shrink-0"
              onClick={() => setEditProfileOpen(true)}
              data-ocid="dashboard.edit_profile_button"
            >
              <Edit2 className="w-4 h-4" />
              Edit Profile
            </Button>
          </div>
        </div>
      </section>

      {/* ── Stats Row ── */}
      <section className="bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 sm:gap-4">
            <StatCard
              icon={LayoutDashboard}
              label="Registered Parcels"
              value={parcelsLoading ? "…" : registeredParcels.length}
              colorClass="bg-primary/10 text-primary"
              ocid="dashboard.registered_count_card"
            />
            <StatCard
              icon={Wallet}
              label="Owned Parcels"
              value={parcelsLoading ? "…" : ownedParcels.length}
              colorClass="bg-secondary/10 text-secondary"
              ocid="dashboard.owned_count_card"
            />
            <StatCard
              icon={Coins}
              label="Portfolio Value"
              value={
                parcelsLoading
                  ? "…"
                  : `${Number(totalPortfolioValue).toLocaleString()} TBK`
              }
              colorClass="bg-chart-3/10 text-chart-3"
              ocid="dashboard.portfolio_value_card"
            />
            <StatCard
              icon={Phone}
              label="Contact Requests"
              value={pendingContactCount}
              colorClass="bg-destructive/10 text-destructive"
              ocid="dashboard.contact_requests_card"
              badge={pendingContactCount}
            />
          </div>
        </div>
      </section>

      {/* ── Tabbed Content ── */}
      <section className="container mx-auto px-4 py-6 space-y-6">
        <Tabs defaultValue="registered" data-ocid="dashboard.tabs">
          <TabsList className="w-full sm:w-auto bg-card border border-border flex-wrap h-auto gap-1 p-1">
            <TabsTrigger
              value="registered"
              className="flex-1 sm:flex-none gap-1.5"
              data-ocid="dashboard.registered_tab"
            >
              <MapPin className="w-3.5 h-3.5" />
              My Registered Lands
            </TabsTrigger>
            <TabsTrigger
              value="owned"
              className="flex-1 sm:flex-none gap-1.5"
              data-ocid="dashboard.owned_tab"
            >
              <Wallet className="w-3.5 h-3.5" />
              My Owned Lands
            </TabsTrigger>
            <TabsTrigger
              value="contacts"
              className="flex-1 sm:flex-none gap-1.5 relative"
              data-ocid="dashboard.contacts_tab"
            >
              <Phone className="w-3.5 h-3.5" />
              Contact Requests
              {pendingContactCount > 0 && (
                <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center inline-flex">
                  {pendingContactCount}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Registered Tab */}
          <TabsContent value="registered" className="mt-5">
            {parcelsLoading ? (
              <ParcelGridSkeleton />
            ) : registeredParcels.length === 0 ? (
              <div
                className="text-center py-14 rounded-xl border-2 border-dashed border-border bg-card"
                data-ocid="registered_parcels.empty_state"
              >
                <MapPin className="w-12 h-12 mx-auto mb-4 text-muted-foreground/40" />
                <h3 className="font-display font-semibold text-foreground mb-2">
                  No registered parcels yet
                </h3>
                <p className="text-sm text-muted-foreground mb-6 max-w-xs mx-auto">
                  Register your first land parcel on the blockchain to get
                  started.
                </p>
                <Link to="/register">
                  <Button
                    type="button"
                    className="btn-primary gap-2"
                    data-ocid="registered_parcels.register_cta"
                  >
                    <Plus className="w-4 h-4" />
                    Register Land
                  </Button>
                </Link>
              </div>
            ) : (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                data-ocid="registered_parcels.list"
              >
                {registeredParcels.map((parcel, i) => (
                  <ParcelActionCard
                    key={`registered-${parcel.id.toString()}`}
                    parcel={parcel}
                    index={i}
                    onListForSale={setListForSaleParcel}
                    onDelist={setDelistParcel}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          {/* Owned Tab */}
          <TabsContent value="owned" className="mt-5">
            {parcelsLoading ? (
              <ParcelGridSkeleton />
            ) : ownedParcels.length === 0 ? (
              <div
                className="text-center py-14 rounded-xl border-2 border-dashed border-border bg-card"
                data-ocid="owned_parcels.empty_state"
              >
                <Wallet className="w-12 h-12 mx-auto mb-4 text-muted-foreground/40" />
                <h3 className="font-display font-semibold text-foreground mb-2">
                  No owned parcels yet
                </h3>
                <p className="text-sm text-muted-foreground mb-6 max-w-xs mx-auto">
                  Browse the marketplace to acquire land parcels recorded on the
                  blockchain.
                </p>
                <Link to="/">
                  <Button
                    type="button"
                    className="btn-primary gap-2"
                    data-ocid="owned_parcels.browse_cta"
                  >
                    Browse Marketplace
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            ) : (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                data-ocid="owned_parcels.list"
              >
                {ownedParcels.map((parcel, i) => (
                  <ParcelCard
                    key={`owned-${parcel.id.toString()}`}
                    parcel={parcel}
                    index={i}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          {/* Contact Requests Tab */}
          <TabsContent value="contacts" className="mt-5">
            <ContactRequestsTab displayName={displayName} />
          </TabsContent>
        </Tabs>

        {/* ── Recent Activity ── */}
        <Card className="card-elevated" data-ocid="dashboard.activity_section">
          <CardHeader className="pb-3 flex flex-row items-center justify-between gap-3">
            <CardTitle className="font-display text-base flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              Recent Activity
            </CardTitle>
            <Badge
              variant="outline"
              className="font-mono text-xs bg-primary/5 text-primary border-primary/20"
            >
              On-Chain
            </Badge>
          </CardHeader>
          <CardContent className="pt-0">
            <RecentActivity
              firstParcelId={ownedParcels[0]?.id}
              isLoading={parcelsLoading}
            />
          </CardContent>
        </Card>

        {/* ── Quick Actions ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Card className="card-elevated group hover:border-primary/50 transition-smooth">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-smooth flex-shrink-0">
                <Plus className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display font-semibold text-foreground text-sm">
                  Register New Land
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Add a new parcel to the blockchain registry
                </p>
              </div>
              <Link to="/register" data-ocid="dashboard.register_land_link">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-1.5 flex-shrink-0 text-primary border-primary/30"
                >
                  Register <ChevronRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="card-elevated group hover:border-secondary/50 transition-smooth">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-smooth flex-shrink-0">
                <MapPin className="w-5 h-5 text-secondary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display font-semibold text-foreground text-sm">
                  Browse Marketplace
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Discover available land parcels for purchase
                </p>
              </div>
              <Link to="/" data-ocid="dashboard.browse_marketplace_link">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-1.5 flex-shrink-0 text-secondary border-secondary/30"
                >
                  Browse <ChevronRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ── Modals ── */}
      <EditProfileModal
        open={editProfileOpen}
        onClose={() => setEditProfileOpen(false)}
        initialName={displayName}
        initialEmail={displayEmail}
      />
      <ListForSaleModal
        parcel={listForSaleParcel}
        onClose={() => setListForSaleParcel(null)}
      />
      <DelistModal
        parcel={delistParcel}
        onClose={() => setDelistParcel(null)}
      />
    </div>
  );
}
