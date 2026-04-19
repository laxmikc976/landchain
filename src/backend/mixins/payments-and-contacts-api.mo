import Types "../types/payments-and-contacts";
import LandLib "../lib/land-registry";
import PaymentsLib "../lib/payments-and-contacts";

mixin (
  state : PaymentsLib.State,
  landState : LandLib.State,
) {

  // --- Payment Orders ---

  public shared ({ caller }) func createPaymentOrder(
    req : Types.CreatePaymentOrderRequest
  ) : async Types.PaymentOrderResult {
    PaymentsLib.createPaymentOrder(state, caller, req, landState.parcels);
  };

  public shared ({ caller }) func initiateCheckout(
    orderId : Types.OrderId
  ) : async Types.CheckoutSessionResult {
    await* PaymentsLib.initiateCheckout(state, caller, orderId);
  };

  public shared ({ caller }) func confirmPayment(
    req : Types.ConfirmPaymentRequest
  ) : async Types.PaymentOrderResult {
    await* PaymentsLib.confirmPayment(state, caller, req, landState);
  };

  public shared query ({ caller }) func getPaymentOrder(
    orderId : Types.OrderId
  ) : async ?Types.PaymentOrder {
    PaymentsLib.getPaymentOrder(state, caller, orderId);
  };

  public shared query ({ caller }) func getMyPaymentOrders() : async [Types.PaymentOrder] {
    PaymentsLib.getMyPaymentOrders(state, caller);
  };

  // --- Contact Requests ---

  public shared ({ caller }) func createContactRequest(
    req : Types.CreateContactRequest
  ) : async Types.ContactRequestResult {
    PaymentsLib.createContactRequest(state, caller, req, landState.parcels);
  };

  public shared ({ caller }) func respondToContactRequest(
    req : Types.RespondContactRequest
  ) : async Types.ContactRequestResult {
    PaymentsLib.respondToContactRequest(state, caller, req);
  };

  public shared query ({ caller }) func getMySentContactRequests() : async [Types.ContactRequest] {
    PaymentsLib.getMySentContactRequests(state, caller);
  };

  public shared query ({ caller }) func getContactRequestsForMyParcels() : async [Types.ContactRequest] {
    PaymentsLib.getContactRequestsForMyParcels(state, caller);
  };

  public shared query ({ caller }) func getContactRequestsForParcel(
    parcelId : Types.ParcelId
  ) : async [Types.ContactRequest] {
    PaymentsLib.getContactRequestsForParcel(state, caller, parcelId, landState.parcels);
  };

  // --- Admin: update Stripe config ---

  public shared func setStripeConfig(secretKey : Text, baseUrl : Text) : async () {
    state.stripeSecretKey := secretKey;
    state.appBaseUrl := baseUrl;
  };

  // --- Call Rooms ---

  public shared ({ caller }) func updateCallStatus(
    req : Types.UpdateCallStatusRequest
  ) : async Types.ContactRequestResult {
    PaymentsLib.updateCallStatus(state, caller, req);
  };

  public shared query ({ caller }) func getCallRoom(
    requestId : Types.ContactRequestId
  ) : async Types.CallRoomResult {
    PaymentsLib.getCallRoom(state, caller, requestId);
  };
};
