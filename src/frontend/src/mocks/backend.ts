import type { backendInterface } from "../backend";
import { Principal } from "@icp-sdk/core/principal";
import { CallStatus, ContactRequestStatus, ParcelStatus, PaymentOrderStatus, TransactionType } from "../backend";

const samplePrincipal = Principal.fromText("aaaaa-aa");
const now = BigInt(Date.now()) * BigInt(1_000_000);

const sampleParcels = [
  {
    id: BigInt(1),
    status: ParcelStatus.Available,
    latitude: 37.7749,
    longitude: -122.4194,
    title: "Green Valley Estate",
    documents: ["deed_001.pdf", "survey_001.pdf"],
    sizeAcres: 12.5,
    owner: samplePrincipal,
    locationDescription: "San Francisco Bay Area, California",
    description: "Prime agricultural land with mountain views and water access. Ideal for development or farming.",
    registrationTimestamp: now - BigInt(86400) * BigInt(1_000_000_000),
    price: BigInt(450_000),
  },
  {
    id: BigInt(2),
    status: ParcelStatus.Available,
    latitude: 34.0522,
    longitude: -118.2437,
    title: "Sunset Ridge Plot",
    documents: ["deed_002.pdf"],
    sizeAcres: 5.3,
    owner: samplePrincipal,
    locationDescription: "Los Angeles County, California",
    description: "Residential development opportunity with stunning sunset views. Near major transit.",
    registrationTimestamp: now - BigInt(172800) * BigInt(1_000_000_000),
    price: BigInt(275_000),
  },
  {
    id: BigInt(3),
    status: ParcelStatus.Sold,
    latitude: 40.7128,
    longitude: -74.006,
    title: "Harbor View Parcel",
    documents: ["deed_003.pdf", "title_003.pdf"],
    sizeAcres: 2.1,
    owner: samplePrincipal,
    locationDescription: "New York Harbor, New York",
    description: "Commercial waterfront parcel with exceptional harbor views. Previously used for maritime operations.",
    registrationTimestamp: now - BigInt(259200) * BigInt(1_000_000_000),
    price: BigInt(1_200_000),
  },
  {
    id: BigInt(4),
    status: ParcelStatus.Pending,
    latitude: 47.6062,
    longitude: -122.3321,
    title: "Cascade Forest Land",
    documents: ["deed_004.pdf"],
    sizeAcres: 45.7,
    owner: samplePrincipal,
    locationDescription: "King County, Washington",
    description: "Expansive forested land in the Cascade foothills. Rich in timber and wildlife habitat.",
    registrationTimestamp: now - BigInt(43200) * BigInt(1_000_000_000),
    price: BigInt(890_000),
  },
];

const sampleTransactions = [
  {
    id: BigInt(1),
    parcelId: BigInt(1),
    transactionType: TransactionType.Register,
    toOwner: samplePrincipal,
    fromOwner: undefined,
    price: BigInt(450_000),
    timestamp: now - BigInt(86400) * BigInt(1_000_000_000),
    note: "Initial land registration on blockchain",
  },
  {
    id: BigInt(2),
    parcelId: BigInt(3),
    transactionType: TransactionType.Transfer,
    toOwner: samplePrincipal,
    fromOwner: samplePrincipal,
    price: BigInt(1_200_000),
    timestamp: now - BigInt(43200) * BigInt(1_000_000_000),
    note: "Ownership transferred",
  },
  {
    id: BigInt(3),
    parcelId: BigInt(2),
    transactionType: TransactionType.List,
    toOwner: samplePrincipal,
    fromOwner: undefined,
    price: BigInt(275_000),
    timestamp: now - BigInt(21600) * BigInt(1_000_000_000),
    note: "Listed for sale on marketplace",
  },
];

export const mockBackend: backendInterface = {
  addAdmin: async (_newAdmin) => true,

  buyLand: async (parcelId) => ({
    __kind__: "ok" as const,
    ok: {
      id: BigInt(sampleTransactions.length + 1),
      parcelId,
      transactionType: TransactionType.Transfer,
      toOwner: samplePrincipal,
      fromOwner: samplePrincipal,
      price: sampleParcels.find((p) => p.id === parcelId)?.price ?? BigInt(0),
      timestamp: now,
      note: "Land purchased on blockchain",
    },
  }),

  delistLand: async (parcelId) => ({
    __kind__: "ok" as const,
    ok: sampleParcels.find((p) => p.id === parcelId) ?? sampleParcels[0],
  }),

  getAllLands: async () => sampleParcels,

  getLand: async (parcelId) =>
    sampleParcels.find((p) => p.id === parcelId) ?? null,

  getLandHistory: async (_parcelId) => sampleTransactions,

  getMarketplaceLands: async () =>
    sampleParcels.filter((p) => p.status === ParcelStatus.Available),

  getMyLands: async () => sampleParcels.slice(0, 2),

  getUserProfile: async (_userId) => ({
    principal: samplePrincipal,
    ownedParcels: [BigInt(1), BigInt(2)],
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    registeredParcels: [BigInt(1), BigInt(2), BigInt(3)],
  }),

  isAdmin: async (_userId) => false,

  listLandForSale: async (parcelId, _price) => ({
    __kind__: "ok" as const,
    ok: sampleParcels.find((p) => p.id === parcelId) ?? sampleParcels[0],
  }),

  registerLand: async (_req) => ({
    __kind__: "ok" as const,
    ok: {
      ...sampleParcels[0],
      id: BigInt(99),
      title: _req.title,
      description: _req.description,
      sizeAcres: _req.sizeAcres,
      price: _req.price,
      latitude: _req.latitude,
      longitude: _req.longitude,
      locationDescription: _req.locationDescription,
      documents: _req.documents,
      status: ParcelStatus.Pending,
      registrationTimestamp: now,
    },
  }),

  rejectLand: async (parcelId, _reason) => ({
    __kind__: "ok" as const,
    ok: {
      ...(sampleParcels.find((p) => p.id === parcelId) ?? sampleParcels[0]),
      status: ParcelStatus.Rejected,
    },
  }),

  searchLands: async (_keyword) => sampleParcels,

  searchLandsByPriceRange: async (minPrice, maxPrice) =>
    sampleParcels.filter((p) => p.price >= minPrice && p.price <= maxPrice),

  searchLandsBySize: async (minSize, maxSize) =>
    sampleParcels.filter(
      (p) => p.sizeAcres >= minSize && p.sizeAcres <= maxSize
    ),

  updateUserProfile: async (req) => ({
    __kind__: "ok" as const,
    ok: {
      principal: samplePrincipal,
      ownedParcels: [BigInt(1), BigInt(2)],
      name: req.name,
      email: req.email,
      registeredParcels: [BigInt(1), BigInt(2)],
    },
  }),

  verifyLand: async (parcelId) => ({
    __kind__: "ok" as const,
    ok: {
      ...(sampleParcels.find((p) => p.id === parcelId) ?? sampleParcels[0]),
      status: ParcelStatus.Available,
    },
  }),

  confirmPayment: async (req) => ({
    __kind__: "ok" as const,
    ok: {
      id: req.orderId,
      parcelId: BigInt(1),
      buyer: samplePrincipal,
      seller: samplePrincipal,
      amountUsd: BigInt(4500),
      status: PaymentOrderStatus.Completed,
      stripePaymentIntentId: req.stripePaymentIntentId,
      stripeCheckoutSessionId: req.stripeCheckoutSessionId,
      createdAt: now,
      updatedAt: now,
    },
  }),

  createContactRequest: async (req) => ({
    __kind__: "ok" as const,
    ok: {
      id: BigInt(Date.now()),
      parcelId: req.parcelId,
      buyerId: samplePrincipal,
      sellerId: samplePrincipal,
      buyerName: req.buyerName,
      buyerPhone: req.buyerPhone,
      message: req.message,
      status: ContactRequestStatus.Pending,
      callStatus: CallStatus.NotStarted,
      callRoomId: `landchain-call-${Date.now()}`,
      createdAt: now,
    },
  }),

  createPaymentOrder: async (req) => ({
    __kind__: "ok" as const,
    ok: {
      id: BigInt(Date.now()),
      parcelId: req.parcelId,
      buyer: samplePrincipal,
      seller: samplePrincipal,
      amountUsd: req.amountUsd,
      status: PaymentOrderStatus.Pending,
      createdAt: now,
      updatedAt: now,
    },
  }),

  getContactRequestsForMyParcels: async () => [],

  getContactRequestsForParcel: async (_parcelId) => [],

  getMyPaymentOrders: async () => [],

  getMySentContactRequests: async () => [],

  getPaymentOrder: async (_orderId) => null,

  initiateCheckout: async (_orderId) => ({
    __kind__: "ok" as const,
    ok: "https://checkout.stripe.com/pay/demo_session_id",
  }),

  respondToContactRequest: async (req) => ({
    __kind__: "ok" as const,
    ok: {
      id: req.requestId,
      parcelId: BigInt(1),
      buyerId: samplePrincipal,
      sellerId: samplePrincipal,
      buyerName: "Demo Buyer",
      buyerPhone: "+1 (555) 000-0000",
      message: "Demo message",
      status: req.accept ? ContactRequestStatus.Accepted : ContactRequestStatus.Declined,
      callStatus: req.accept ? CallStatus.NotStarted : CallStatus.NotStarted,
      callRoomId: `landchain-call-${req.requestId.toString()}`,
      createdAt: now,
      respondedAt: now,
    },
  }),

  setStripeConfig: async (_secretKey, _baseUrl) => undefined,

  getCallRoom: async (requestId) => ({
    __kind__: "ok" as const,
    ok: {
      callRoomId: `landchain-call-${requestId.toString()}`,
      callStatus: CallStatus.NotStarted,
    },
  }),

  updateCallStatus: async (req) => ({
    __kind__: "ok" as const,
    ok: {
      id: req.requestId,
      parcelId: BigInt(1),
      buyerId: samplePrincipal,
      sellerId: samplePrincipal,
      buyerName: "Demo Buyer",
      buyerPhone: "+1 (555) 000-0000",
      message: "Demo message",
      status: ContactRequestStatus.Accepted,
      callStatus: req.status,
      callRoomId: `landchain-call-${req.requestId.toString()}`,
      createdAt: now,
    },
  }),
};
