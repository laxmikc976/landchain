import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type OrderId = bigint;
export type ContactRequestResult = {
    __kind__: "ok";
    ok: ContactRequest;
} | {
    __kind__: "err";
    err: string;
};
export type Timestamp = bigint;
export type TransactionResult = {
    __kind__: "ok";
    ok: Transaction;
} | {
    __kind__: "err";
    err: string;
};
export interface CreatePaymentOrderRequest {
    parcelId: ParcelId;
    amountUsd: bigint;
}
export interface Transaction {
    id: TransactionId;
    toOwner: UserId;
    transactionType: TransactionType;
    note?: string;
    parcelId: ParcelId;
    timestamp: Timestamp;
    price: bigint;
    fromOwner?: UserId;
}
export type TransactionId = bigint;
export interface UpdateProfileRequest {
    name: string;
    email: string;
}
export interface RespondContactRequest {
    accept: boolean;
    requestId: ContactRequestId;
}
export interface ContactRequest {
    id: ContactRequestId;
    status: ContactRequestStatus;
    callStatus: CallStatus;
    createdAt: Timestamp;
    callDuration?: bigint;
    buyerPhone: string;
    message: string;
    parcelId: ParcelId;
    buyerId: UserId;
    sellerId: UserId;
    buyerName: string;
    respondedAt?: Timestamp;
    callRoomId: string;
}
export interface RegisterLandRequest {
    latitude: number;
    title: string;
    documents: Array<string>;
    sizeAcres: number;
    locationDescription: string;
    description: string;
    longitude: number;
    price: bigint;
}
export interface LandParcel {
    id: ParcelId;
    status: ParcelStatus;
    latitude: number;
    title: string;
    documents: Array<string>;
    sizeAcres: number;
    owner: UserId;
    locationDescription: string;
    description: string;
    longitude: number;
    registrationTimestamp: Timestamp;
    price: bigint;
}
export interface PaymentOrder {
    id: OrderId;
    status: PaymentOrderStatus;
    createdAt: Timestamp;
    seller: UserId;
    stripeCheckoutSessionId?: string;
    updatedAt: Timestamp;
    parcelId: ParcelId;
    stripePaymentIntentId?: string;
    amountUsd: bigint;
    buyer: UserId;
}
export interface CreateContactRequest {
    buyerPhone: string;
    message: string;
    parcelId: ParcelId;
    buyerName: string;
}
export type ContactRequestId = bigint;
export type ParcelId = bigint;
export type UserProfileResult = {
    __kind__: "ok";
    ok: UserProfile;
} | {
    __kind__: "err";
    err: string;
};
export type CheckoutSessionResult = {
    __kind__: "ok";
    ok: string;
} | {
    __kind__: "err";
    err: string;
};
export type PaymentOrderResult = {
    __kind__: "ok";
    ok: PaymentOrder;
} | {
    __kind__: "err";
    err: string;
};
export interface CallRoomInfo {
    callStatus: CallStatus;
    callRoomId: string;
}
export type UserId = Principal;
export type CallRoomResult = {
    __kind__: "ok";
    ok: CallRoomInfo;
} | {
    __kind__: "err";
    err: string;
};
export interface ConfirmPaymentRequest {
    stripeCheckoutSessionId: string;
    orderId: OrderId;
    stripePaymentIntentId: string;
}
export interface UpdateCallStatusRequest {
    status: CallStatus;
    duration?: bigint;
    requestId: ContactRequestId;
}
export interface UserProfile {
    principal: UserId;
    ownedParcels: Array<ParcelId>;
    name: string;
    email: string;
    registeredParcels: Array<ParcelId>;
}
export type LandRegistryResult = {
    __kind__: "ok";
    ok: LandParcel;
} | {
    __kind__: "err";
    err: string;
};
export enum CallStatus {
    Ended = "Ended",
    Active = "Active",
    NotStarted = "NotStarted"
}
export enum ContactRequestStatus {
    Accepted = "Accepted",
    Declined = "Declined",
    Pending = "Pending"
}
export enum ParcelStatus {
    Available = "Available",
    Sold = "Sold",
    Rejected = "Rejected",
    Pending = "Pending"
}
export enum PaymentOrderStatus {
    Failed = "Failed",
    Refunded = "Refunded",
    Completed = "Completed",
    Pending = "Pending"
}
export enum TransactionType {
    List = "List",
    Reject = "Reject",
    Delist = "Delist",
    Register = "Register",
    Transfer = "Transfer",
    Verify = "Verify"
}
export interface backendInterface {
    addAdmin(newAdmin: UserId): Promise<boolean>;
    buyLand(parcelId: ParcelId): Promise<TransactionResult>;
    confirmPayment(req: ConfirmPaymentRequest): Promise<PaymentOrderResult>;
    createContactRequest(req: CreateContactRequest): Promise<ContactRequestResult>;
    createPaymentOrder(req: CreatePaymentOrderRequest): Promise<PaymentOrderResult>;
    delistLand(parcelId: ParcelId): Promise<LandRegistryResult>;
    getAllLands(): Promise<Array<LandParcel>>;
    getCallRoom(requestId: ContactRequestId): Promise<CallRoomResult>;
    getContactRequestsForMyParcels(): Promise<Array<ContactRequest>>;
    getContactRequestsForParcel(parcelId: ParcelId): Promise<Array<ContactRequest>>;
    getLand(parcelId: ParcelId): Promise<LandParcel | null>;
    getLandHistory(parcelId: ParcelId): Promise<Array<Transaction>>;
    getMarketplaceLands(): Promise<Array<LandParcel>>;
    getMyLands(): Promise<Array<LandParcel>>;
    getMyPaymentOrders(): Promise<Array<PaymentOrder>>;
    getMySentContactRequests(): Promise<Array<ContactRequest>>;
    getPaymentOrder(orderId: OrderId): Promise<PaymentOrder | null>;
    getUserProfile(userId: UserId): Promise<UserProfile | null>;
    initiateCheckout(orderId: OrderId): Promise<CheckoutSessionResult>;
    isAdmin(userId: UserId): Promise<boolean>;
    listLandForSale(parcelId: ParcelId, price: bigint): Promise<LandRegistryResult>;
    registerLand(req: RegisterLandRequest): Promise<LandRegistryResult>;
    rejectLand(parcelId: ParcelId, reason: string): Promise<LandRegistryResult>;
    respondToContactRequest(req: RespondContactRequest): Promise<ContactRequestResult>;
    searchLands(keyword: string): Promise<Array<LandParcel>>;
    searchLandsByPriceRange(minPrice: bigint, maxPrice: bigint): Promise<Array<LandParcel>>;
    searchLandsBySize(minSize: number, maxSize: number): Promise<Array<LandParcel>>;
    setStripeConfig(secretKey: string, baseUrl: string): Promise<void>;
    updateCallStatus(req: UpdateCallStatusRequest): Promise<ContactRequestResult>;
    updateUserProfile(req: UpdateProfileRequest): Promise<UserProfileResult>;
    verifyLand(parcelId: ParcelId): Promise<LandRegistryResult>;
}
