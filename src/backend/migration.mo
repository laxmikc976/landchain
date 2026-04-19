import NewTypes "types/payments-and-contacts";
import Map "mo:core/Map";

module {
  // ── Old types (inline copies from .old/src/backend) ──────────────────────
  type OldContactRequestStatus = {
    #Pending;
    #Accepted;
    #Declined;
  };

  type OldCallStatus = {
    #NotStarted;
    #Active;
    #Ended;
  };

  type OldContactRequest = {
    id : Nat;
    parcelId : Nat;
    buyerId : Principal;
    sellerId : Principal;
    buyerName : Text;
    buyerPhone : Text;
    message : Text;
    status : OldContactRequestStatus;
    createdAt : Int;
    respondedAt : ?Int;
    callRoomId : Text;
    callStatus : OldCallStatus;
    callDuration : ?Nat;
  };

  type OldPaymentOrderStatus = {
    #Pending;
    #Completed;
    #Failed;
    #Refunded;
  };

  type OldPaymentOrder = {
    id : Nat;
    parcelId : Nat;
    buyer : Principal;
    seller : Principal;
    amountUsd : Nat;
    status : OldPaymentOrderStatus;
    stripePaymentIntentId : ?Text;
    stripeCheckoutSessionId : ?Text;
    createdAt : Int;
    updatedAt : Int;
  };

  type OldPaymentsState = {
    orders : Map.Map<Nat, OldPaymentOrder>;
    contactRequests : Map.Map<Nat, OldContactRequest>;
    var nextOrderId : Nat;
    var nextContactRequestId : Nat;
    var stripeSecretKey : Text;
    var appBaseUrl : Text;
  };

  type OldActor = {
    paymentsState : OldPaymentsState;
  };

  type NewPaymentsState = {
    orders : Map.Map<Nat, NewTypes.PaymentOrder>;
    contactRequests : Map.Map<Nat, NewTypes.ContactRequest>;
    var nextOrderId : Nat;
    var nextContactRequestId : Nat;
    var stripeSecretKey : Text;
    var appBaseUrl : Text;
  };

  type NewActor = {
    paymentsState : NewPaymentsState;
  };

  public func run(old : OldActor) : NewActor {
    let migratedRequests = old.paymentsState.contactRequests.map<Nat, OldContactRequest, NewTypes.ContactRequest>(
      func(_id, r) {
        {
          r with
          callRoomId = r.callRoomId;
          callStatus = r.callStatus;
          callDuration = r.callDuration;
        }
      }
    );

    let newPaymentsState : NewPaymentsState = {
      orders = old.paymentsState.orders;
      contactRequests = migratedRequests;
      var nextOrderId = old.paymentsState.nextOrderId;
      var nextContactRequestId = old.paymentsState.nextContactRequestId;
      var stripeSecretKey = old.paymentsState.stripeSecretKey;
      var appBaseUrl = old.paymentsState.appBaseUrl;
    };

    { paymentsState = newPaymentsState };
  };
};
