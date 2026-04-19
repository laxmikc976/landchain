import type { Principal } from "@icp-sdk/core/principal";

// ─── Primitive aliases ────────────────────────────────────────────────────────
export type UserId = Principal;
export type ParcelId = bigint;
export type TransactionId = bigint;
export type Timestamp = bigint;
export type OrderId = bigint;
export type ContactRequestId = bigint;

// ─── Enums ────────────────────────────────────────────────────────────────────
export type ParcelStatus = "Available" | "Pending" | "Sold" | "Rejected";
export type TransactionType =
  | "Register"
  | "Transfer"
  | "List"
  | "Delist"
  | "Verify"
  | "Reject";

export type PaymentOrderStatus =
  | "Pending"
  | "Completed"
  | "Failed"
  | "Refunded";

export type ContactRequestStatus = "Pending" | "Accepted" | "Declined";

export type CallStatus = "NotStarted" | "Active" | "Ended";

// ─── Core models ──────────────────────────────────────────────────────────────
export interface LandParcel {
  id: ParcelId;
  title: string;
  locationDescription: string;
  latitude: number;
  longitude: number;
  sizeAcres: number;
  price: bigint;
  description: string;
  status: ParcelStatus;
  owner: UserId;
  registrationTimestamp: Timestamp;
  documents: string[];
  imageUrl?: string;
}

export interface Transaction {
  id: TransactionId;
  parcelId: ParcelId;
  fromOwner?: UserId;
  toOwner: UserId;
  price: bigint;
  timestamp: Timestamp;
  transactionType: TransactionType;
  note?: string;
}

export interface UserProfile {
  principal: UserId;
  name: string;
  email: string;
  registeredParcels: ParcelId[];
  ownedParcels: ParcelId[];
}

export interface PaymentOrder {
  id: OrderId;
  parcelId: ParcelId;
  buyer: UserId;
  seller: UserId;
  amountUsd: bigint;
  status: PaymentOrderStatus;
  stripePaymentIntentId?: string;
  stripeCheckoutSessionId?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface ContactRequest {
  id: ContactRequestId;
  parcelId: ParcelId;
  buyerId: UserId;
  sellerId: UserId;
  buyerName: string;
  buyerPhone: string;
  message: string;
  status: ContactRequestStatus;
  callRoomId?: string;
  callStatus?: CallStatus;
  callDuration?: bigint | null;
  createdAt: Timestamp;
  respondedAt?: Timestamp;
  /** Parcel title — populated on the frontend for display */
  parcelTitle?: string;
}

// ─── UI helpers ───────────────────────────────────────────────────────────────
export const PARCEL_STATUS_LABELS: Record<ParcelStatus, string> = {
  Available: "Available",
  Pending: "Pending",
  Sold: "Sold",
  Rejected: "Rejected",
};

export const TX_TYPE_LABELS: Record<TransactionType, string> = {
  Register: "Registration",
  Transfer: "Transfer",
  List: "Listed",
  Delist: "Delisted",
  Verify: "Verified",
  Reject: "Rejected",
};

export const PAYMENT_STATUS_LABELS: Record<PaymentOrderStatus, string> = {
  Pending: "Pending",
  Completed: "Completed",
  Failed: "Failed",
  Refunded: "Refunded",
};

export const CONTACT_STATUS_LABELS: Record<ContactRequestStatus, string> = {
  Pending: "Pending",
  Accepted: "Accepted",
  Declined: "Declined",
};
