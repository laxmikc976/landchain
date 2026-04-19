import Common "common";

module {
  public type UserId = Common.UserId;
  public type ParcelId = Common.ParcelId;
  public type Timestamp = Common.Timestamp;

  public type OrderId = Nat;
  public type ContactRequestId = Nat;

  public type PaymentOrderStatus = {
    #Pending;
    #Completed;
    #Failed;
    #Refunded;
  };

  public type ContactRequestStatus = {
    #Pending;
    #Accepted;
    #Declined;
  };

  public type CallStatus = {
    #NotStarted;
    #Active;
    #Ended;
  };

  public type PaymentOrder = {
    id : OrderId;
    parcelId : ParcelId;
    buyer : UserId;
    seller : UserId;
    amountUsd : Nat;
    status : PaymentOrderStatus;
    stripePaymentIntentId : ?Text;
    stripeCheckoutSessionId : ?Text;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  public type ContactRequest = {
    id : ContactRequestId;
    parcelId : ParcelId;
    buyerId : UserId;
    sellerId : UserId;
    buyerName : Text;
    buyerPhone : Text;
    message : Text;
    status : ContactRequestStatus;
    createdAt : Timestamp;
    respondedAt : ?Timestamp;
    callRoomId : Text;
    callStatus : CallStatus;
    callDuration : ?Nat;
  };

  public type CallRoomInfo = {
    callRoomId : Text;
    callStatus : CallStatus;
  };

  public type CallRoomResult = {
    #ok : CallRoomInfo;
    #err : Text;
  };

  public type UpdateCallStatusRequest = {
    requestId : ContactRequestId;
    status : CallStatus;
    duration : ?Nat;
  };

  public type CreatePaymentOrderRequest = {
    parcelId : ParcelId;
    amountUsd : Nat;
  };

  public type ConfirmPaymentRequest = {
    orderId : OrderId;
    stripePaymentIntentId : Text;
    stripeCheckoutSessionId : Text;
  };

  public type CreateContactRequest = {
    parcelId : ParcelId;
    buyerName : Text;
    buyerPhone : Text;
    message : Text;
  };

  public type RespondContactRequest = {
    requestId : ContactRequestId;
    accept : Bool;
  };

  public type PaymentOrderResult = {
    #ok : PaymentOrder;
    #err : Text;
  };

  public type ContactRequestResult = {
    #ok : ContactRequest;
    #err : Text;
  };

  public type CheckoutSessionResult = {
    #ok : Text;
    #err : Text;
  };
};
