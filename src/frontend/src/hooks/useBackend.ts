import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  CallStatus,
  ContactRequest,
  ContactRequestId,
  LandParcel,
  OrderId,
  ParcelStatus,
  PaymentOrder,
  Transaction,
  TransactionType,
  UserProfile,
} from "../types";

// ─── Sample data ─────────────────────────────────────────────────────────────
const makePrincipalStub = (text: string) =>
  ({
    toText: () => text,
    compareTo: () => 0 as const,
    isAnonymous: () => false,
    _isPrincipal: true as const,
    toUint8Array: () => new Uint8Array(),
    toHex: () => "",
  }) as never;

const SAMPLE_PARCELS: LandParcel[] = [
  {
    id: BigInt(7892),
    title: "#TB-7892",
    locationDescription: "Greenwood District, Block 4",
    latitude: 40.7128,
    longitude: -74.006,
    sizeAcres: 1.2,
    price: BigInt(15000),
    description:
      "Prime agricultural land with river access, flat terrain suitable for development.",
    status: "Available",
    owner: makePrincipalStub("2vxsx-fae"),
    registrationTimestamp: BigInt(Date.now()),
    documents: [],
    imageUrl: "/assets/generated/parcel-7892.dim_600x400.jpg",
  },
  {
    id: BigInt(7894),
    title: "#TB-7894",
    locationDescription: "Greenwood District, Block 6",
    latitude: 40.7148,
    longitude: -74.004,
    sizeAcres: 3.0,
    price: BigInt(20000),
    description:
      "Scenic hillside plot with panoramic views, 300 sqm cleared area.",
    status: "Sold",
    owner: makePrincipalStub("3xwpq-abc"),
    registrationTimestamp: BigInt(Date.now() - 86400000),
    documents: [],
    imageUrl: "/assets/generated/parcel-7894.dim_600x400.jpg",
  },
  {
    id: BigInt(7893),
    title: "#TB-7893",
    locationDescription: "Greenwood District, Block 5",
    latitude: 40.7138,
    longitude: -74.005,
    sizeAcres: 1.8,
    price: BigInt(18500),
    description:
      "Mixed-use parcel bordering commercial zone, high visibility location.",
    status: "Pending",
    owner: makePrincipalStub("4yzrk-def"),
    registrationTimestamp: BigInt(Date.now() - 172800000),
    documents: [],
    imageUrl: "/assets/generated/parcel-7893.dim_600x400.jpg",
  },
  {
    id: BigInt(7895),
    title: "#TB-7895",
    locationDescription: "Riverside Valley, Plot 12",
    latitude: 40.7118,
    longitude: -74.008,
    sizeAcres: 2.4,
    price: BigInt(22000),
    description:
      "Waterfront parcel with direct river access, excellent for eco-resort.",
    status: "Available",
    owner: makePrincipalStub("5abcd-ghi"),
    registrationTimestamp: BigInt(Date.now() - 259200000),
    documents: [],
    imageUrl: "/assets/generated/parcel-7895.dim_600x400.jpg",
  },
  {
    id: BigInt(7896),
    title: "#TB-7896",
    locationDescription: "Highland Estates, Lot 3",
    latitude: 40.7158,
    longitude: -74.003,
    sizeAcres: 0.9,
    price: BigInt(12000),
    description: "Compact residential plot in premium gated community area.",
    status: "Available",
    owner: makePrincipalStub("6efgh-jkl"),
    registrationTimestamp: BigInt(Date.now() - 345600000),
    documents: [],
    imageUrl: "/assets/generated/parcel-7896.dim_600x400.jpg",
  },
  {
    id: BigInt(7897),
    title: "#TB-7897",
    locationDescription: "East Commerce Zone, Unit 7",
    latitude: 40.7108,
    longitude: -74.007,
    sizeAcres: 5.0,
    price: BigInt(45000),
    description: "Large industrial-zoned parcel adjacent to transport hub.",
    status: "Available",
    owner: makePrincipalStub("7ijkl-mno"),
    registrationTimestamp: BigInt(Date.now() - 432000000),
    documents: [],
    imageUrl: "/assets/generated/parcel-7897.dim_600x400.jpg",
  },
];

const SAMPLE_TRANSACTIONS: Transaction[] = [
  {
    id: BigInt(1),
    parcelId: BigInt(7892),
    fromOwner: undefined,
    toOwner: SAMPLE_PARCELS[0].owner,
    price: BigInt(15000),
    timestamp: BigInt(1706832000000),
    transactionType: "Register",
    note: "Initial registration on-chain",
  },
  {
    id: BigInt(2),
    parcelId: BigInt(7892),
    fromOwner: SAMPLE_PARCELS[0].owner,
    toOwner: SAMPLE_PARCELS[1].owner,
    price: BigInt(20000),
    timestamp: BigInt(1706832060000),
    transactionType: "Transfer",
  },
  {
    id: BigInt(3),
    parcelId: BigInt(7894),
    fromOwner: SAMPLE_PARCELS[1].owner,
    toOwner: SAMPLE_PARCELS[2].owner,
    price: BigInt(15000),
    timestamp: BigInt(1706832120000),
    transactionType: "Transfer",
  },
  {
    id: BigInt(4),
    parcelId: BigInt(7893),
    fromOwner: SAMPLE_PARCELS[2].owner,
    toOwner: SAMPLE_PARCELS[2].owner,
    price: BigInt(18500),
    timestamp: BigInt(1706832180000),
    transactionType: "List",
  },
  {
    id: BigInt(5),
    parcelId: BigInt(7895),
    fromOwner: undefined,
    toOwner: SAMPLE_PARCELS[3].owner,
    price: BigInt(22000),
    timestamp: BigInt(1706832240000),
    transactionType: "Register",
  },
  {
    id: BigInt(6),
    parcelId: BigInt(7892),
    fromOwner: SAMPLE_PARCELS[0].owner,
    toOwner: SAMPLE_PARCELS[0].owner,
    price: BigInt(0),
    timestamp: BigInt(1706832300000),
    transactionType: "Verify",
    note: "Government registry verification completed",
  },
];

// ─── Land hooks ───────────────────────────────────────────────────────────────
export function useAllParcels() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<LandParcel[]>({
    queryKey: ["parcels"],
    queryFn: async () => {
      if (!actor || isFetching) return SAMPLE_PARCELS;
      return SAMPLE_PARCELS; // swap with actor.getAllLands() when live
    },
    enabled: true,
    staleTime: 30_000,
  });
}

export function useMarketplaceParcels() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<LandParcel[]>({
    queryKey: ["parcels", "marketplace"],
    queryFn: async () => {
      if (!actor || isFetching)
        return SAMPLE_PARCELS.filter((p) => p.status === "Available");
      return SAMPLE_PARCELS.filter((p) => p.status === "Available");
    },
    enabled: true,
    staleTime: 30_000,
  });
}

export function useMyParcels(principalText: string | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<LandParcel[]>({
    queryKey: ["parcels", "mine", principalText],
    queryFn: async () => {
      if (!principalText) return [];
      if (!actor || isFetching) return SAMPLE_PARCELS;
      return SAMPLE_PARCELS; // swap with actor.getMyLands() when live
    },
    enabled: !!principalText,
    staleTime: 30_000,
  });
}

export function useParcel(id: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<LandParcel | undefined>({
    queryKey: ["parcel", id?.toString()],
    queryFn: async () => {
      if (id === undefined) return undefined;
      if (!actor || isFetching) return SAMPLE_PARCELS.find((p) => p.id === id);
      return SAMPLE_PARCELS.find((p) => p.id === id);
    },
    enabled: id !== undefined,
  });
}

export function useTransactions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Transaction[]>({
    queryKey: ["transactions"],
    queryFn: async () => {
      if (!actor || isFetching) return SAMPLE_TRANSACTIONS;
      return SAMPLE_TRANSACTIONS;
    },
    enabled: true,
    staleTime: 30_000,
  });
}

export function useLandHistory(parcelId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Transaction[]>({
    queryKey: ["transactions", "land", parcelId?.toString()],
    queryFn: async () => {
      if (parcelId === undefined) return [];
      if (!actor || isFetching)
        return SAMPLE_TRANSACTIONS.filter((t) => t.parcelId === parcelId);
      return SAMPLE_TRANSACTIONS.filter((t) => t.parcelId === parcelId);
    },
    enabled: parcelId !== undefined,
    staleTime: 30_000,
  });
}

export function useUserProfile(principalText: string | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserProfile | undefined>({
    queryKey: ["userProfile", principalText],
    queryFn: async () => {
      if (!principalText || !actor || isFetching) return undefined;
      return undefined;
    },
    enabled: !!principalText,
  });
}

export function useSearchLands(query: string) {
  return useQuery<LandParcel[]>({
    queryKey: ["parcels", "search", query],
    queryFn: async () => {
      if (!query.trim()) return SAMPLE_PARCELS;
      const lower = query.toLowerCase();
      return SAMPLE_PARCELS.filter(
        (p) =>
          p.title.toLowerCase().includes(lower) ||
          p.locationDescription.toLowerCase().includes(lower) ||
          p.description.toLowerCase().includes(lower),
      );
    },
    enabled: true,
    staleTime: 10_000,
  });
}

export function useSearchByPriceRange(min: bigint, max: bigint) {
  return useQuery<LandParcel[]>({
    queryKey: ["parcels", "price", min.toString(), max.toString()],
    queryFn: async () => {
      return SAMPLE_PARCELS.filter((p) => p.price >= min && p.price <= max);
    },
    enabled: max >= min,
    staleTime: 10_000,
  });
}

export function useSearchBySize(minAcres: number, maxAcres: number) {
  return useQuery<LandParcel[]>({
    queryKey: ["parcels", "size", minAcres, maxAcres],
    queryFn: async () => {
      return SAMPLE_PARCELS.filter(
        (p) => p.sizeAcres >= minAcres && p.sizeAcres <= maxAcres,
      );
    },
    enabled: maxAcres >= minAcres,
    staleTime: 10_000,
  });
}

export function useRegisterParcel() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      title: string;
      locationDescription: string;
      latitude: number;
      longitude: number;
      sizeAcres: number;
      price: bigint;
      description: string;
    }) => {
      return { id: BigInt(Math.floor(Math.random() * 9000) + 1000), ...data };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["parcels"] });
    },
  });
}

export function useBuyParcel() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (parcelId: bigint) => {
      return { parcelId, success: true };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["parcels"] });
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
  });
}

export function useUpdateUserProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { name: string; email: string }) => {
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userProfile"] });
    },
  });
}

export function useListLandForSale() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { parcelId: bigint; price: bigint }) => {
      return { parcelId: data.parcelId, price: data.price, success: true };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["parcels"] });
    },
  });
}

export function useDelistLand() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (parcelId: bigint) => {
      return { parcelId, success: true };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["parcels"] });
    },
  });
}

// ─── Payment hooks ────────────────────────────────────────────────────────────
export function useCreatePaymentOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { parcelId: bigint; amountUsd: bigint }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.createPaymentOrder({
        parcelId: data.parcelId,
        amountUsd: data.amountUsd,
      });
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["paymentOrders"] });
    },
  });
}

export function useInitiateCheckout() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (orderId: OrderId) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.initiateCheckout(orderId);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok; // returns Stripe checkout URL
    },
  });
}

export function useConfirmPayment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      orderId: OrderId;
      stripePaymentIntentId: string;
      stripeCheckoutSessionId: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.confirmPayment({
        orderId: data.orderId,
        stripePaymentIntentId: data.stripePaymentIntentId,
        stripeCheckoutSessionId: data.stripeCheckoutSessionId,
      });
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["parcels"] });
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      queryClient.invalidateQueries({ queryKey: ["paymentOrders"] });
    },
  });
}

export function useMyPaymentOrders() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PaymentOrder[]>({
    queryKey: ["paymentOrders"],
    queryFn: async () => {
      if (!actor || isFetching) return [];
      return actor.getMyPaymentOrders();
    },
    enabled: true,
    staleTime: 30_000,
  });
}

// ─── Sample contact requests ──────────────────────────────────────────────────
const SAMPLE_CONTACT_REQUESTS: ContactRequest[] = [
  {
    id: BigInt(1),
    parcelId: BigInt(7895),
    buyerId: makePrincipalStub("buyer-aaa"),
    sellerId: makePrincipalStub("5abcd-ghi"),
    buyerName: "James Okonkwo",
    buyerPhone: "+1 (555) 234-5678",
    message:
      "Hello, I am very interested in this waterfront parcel. Would you be open to scheduling a site visit this weekend? I have financing pre-approved.",
    status: "Pending",
    createdAt: BigInt(Date.now() - 3600000),
  },
  {
    id: BigInt(2),
    parcelId: BigInt(7896),
    buyerId: makePrincipalStub("buyer-bbb"),
    sellerId: makePrincipalStub("6efgh-jkl"),
    buyerName: "Priya Sharma",
    buyerPhone: "+1 (555) 876-5432",
    message:
      "Interested in Highland Estates Lot 3. Can we discuss the asking price? I would like to make an offer.",
    status: "Accepted",
    callRoomId: "landchain-call-2",
    callStatus: "NotStarted",
    callDuration: null,
    createdAt: BigInt(Date.now() - 86400000),
    respondedAt: BigInt(Date.now() - 43200000),
  },
  {
    id: BigInt(3),
    parcelId: BigInt(7892),
    buyerId: makePrincipalStub("buyer-ccc"),
    sellerId: makePrincipalStub("2vxsx-fae"),
    buyerName: "Carlos Mendez",
    buyerPhone: "+1 (555) 321-9876",
    message:
      "Looking to acquire agricultural land for organic farming. Your parcel looks ideal. Is the price negotiable?",
    status: "Declined",
    createdAt: BigInt(Date.now() - 172800000),
    respondedAt: BigInt(Date.now() - 129600000),
  },
];

// ─── Contact request hooks ────────────────────────────────────────────────────
export function useCreateContactRequest() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      parcelId: bigint;
      buyerName: string;
      buyerPhone: string;
      message: string;
    }) => {
      if (!actor) {
        // demo mode — simulate success
        return { id: BigInt(Date.now()), ...data, status: "Pending" as const };
      }
      const result = await actor.createContactRequest({
        parcelId: data.parcelId,
        buyerName: data.buyerName,
        buyerPhone: data.buyerPhone,
        message: data.message,
      });
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contactRequests"] });
    },
  });
}

export function useRespondContactRequest() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      requestId: ContactRequestId;
      accept: boolean;
    }) => {
      if (!actor) {
        return { requestId: data.requestId, accept: data.accept };
      }
      const result = await actor.respondToContactRequest({
        requestId: data.requestId,
        accept: data.accept,
      });
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contactRequests"] });
    },
  });
}

/** Requests I sent as a buyer */
export function useMyContactRequests() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ContactRequest[]>({
    queryKey: ["contactRequests", "sent"],
    queryFn: async () => {
      if (!actor || isFetching) return SAMPLE_CONTACT_REQUESTS.slice(0, 2);
      return actor.getMySentContactRequests();
    },
    enabled: true,
    staleTime: 30_000,
  });
}

export function useMySentContactRequests() {
  return useMyContactRequests();
}

export function useContactRequestsForMyParcels() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ContactRequest[]>({
    queryKey: ["contactRequests", "received"],
    queryFn: async () => {
      if (!actor || isFetching) return SAMPLE_CONTACT_REQUESTS;
      return actor.getContactRequestsForMyParcels();
    },
    enabled: true,
    staleTime: 30_000,
  });
}

// ─── Call hooks ───────────────────────────────────────────────────────────────
export function useUpdateCallStatus() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      requestId: ContactRequestId;
      callStatus: CallStatus;
      callDuration?: bigint;
    }) => {
      if (!actor) {
        // demo mode — optimistically update sample data
        return { requestId: data.requestId, callStatus: data.callStatus };
      }
      const result = await actor.updateCallStatus({
        requestId: data.requestId,
        status: data.callStatus as import("../backend").CallStatus,
        duration: data.callDuration,
      });
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contactRequests"] });
    },
  });
}

export function useGetCallRoom(requestId: ContactRequestId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<string | null>({
    queryKey: ["callRoom", requestId?.toString()],
    queryFn: async () => {
      if (!requestId) return null;
      if (!actor || isFetching) {
        // demo mode — return deterministic room name
        return `landchain-call-${requestId.toString()}`;
      }
      const result = await actor.getCallRoom(requestId);
      if (result.__kind__ === "err") return null;
      return result.ok.callRoomId ?? null;
    },
    enabled: requestId !== null,
    staleTime: 60_000,
  });
}

export type {
  LandParcel,
  Transaction,
  UserProfile,
  ParcelStatus,
  TransactionType,
  PaymentOrder,
  ContactRequest,
  ContactRequestId,
  OrderId,
  CallStatus,
};
