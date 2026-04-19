import Types "../types/payments-and-contacts";
import LandTypes "../types/land-registry";
import LandLib "land-registry";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Nat "mo:core/Nat";

module {
  public type State = {
    orders : Map.Map<Types.OrderId, Types.PaymentOrder>;
    contactRequests : Map.Map<Types.ContactRequestId, Types.ContactRequest>;
    var nextOrderId : Nat;
    var nextContactRequestId : Nat;
    var stripeSecretKey : Text;
    var appBaseUrl : Text;
  };

  public func newState() : State {
    {
      orders = Map.empty<Types.OrderId, Types.PaymentOrder>();
      contactRequests = Map.empty<Types.ContactRequestId, Types.ContactRequest>();
      var nextOrderId = 0;
      var nextContactRequestId = 0;
      var stripeSecretKey = "sk_test_placeholder";
      var appBaseUrl = "https://your-app.icp0.io";
    };
  };

  // ── Management canister HTTP type (matches aaaaa-aa.did exactly) ───────────

  type IC = actor {
    http_request : ({
      url : Text;
      max_response_bytes : ?Nat64;
      method : { #get; #head; #post };
      headers : [{ name : Text; value : Text }];
      body : ?Blob;
      transform : ?{
        function : shared query ({
          response : { status : Nat; headers : [{ name : Text; value : Text }]; body : Blob };
          context : Blob;
        }) -> async { status : Nat; headers : [{ name : Text; value : Text }]; body : Blob };
        context : Blob;
      };
      is_replicated : ?Bool;
    }) -> async { status : Nat; headers : [{ name : Text; value : Text }]; body : Blob };
  };

  let ic : IC = actor ("aaaaa-aa");

  // ── Payment Orders ─────────────────────────────────────────────────────────

  public func createPaymentOrder(
    state : State,
    caller : Types.UserId,
    req : Types.CreatePaymentOrderRequest,
    parcels : Map.Map<LandTypes.ParcelId, LandTypes.LandParcel>,
  ) : Types.PaymentOrderResult {
    if (caller.isAnonymous()) {
      return #err("Anonymous principals cannot create payment orders");
    };
    let parcel = switch (parcels.get(req.parcelId)) {
      case null { return #err("Parcel not found") };
      case (?p) p;
    };
    if (parcel.status != #Available) {
      return #err("Parcel is not available for purchase");
    };
    if (Principal.equal(parcel.owner, caller)) {
      return #err("You already own this parcel");
    };
    let id = state.nextOrderId;
    state.nextOrderId += 1;
    let now = Time.now();
    let order : Types.PaymentOrder = {
      id;
      parcelId = req.parcelId;
      buyer = caller;
      seller = parcel.owner;
      amountUsd = req.amountUsd;
      status = #Pending;
      stripePaymentIntentId = null;
      stripeCheckoutSessionId = null;
      createdAt = now;
      updatedAt = now;
    };
    state.orders.add(id, order);
    #ok(order);
  };

  /// Creates a Stripe Checkout Session via HTTP outcall.
  /// Returns the checkout session URL the frontend should redirect to.
  public func initiateCheckout(
    state : State,
    caller : Types.UserId,
    orderId : Types.OrderId,
  ) : async* Types.CheckoutSessionResult {
    let stripeSecretKey = state.stripeSecretKey;
    let successUrl = state.appBaseUrl # "/payment-success";
    let cancelUrl = state.appBaseUrl # "/payment-cancel";
    if (caller.isAnonymous()) {
      return #err("Anonymous principals cannot initiate checkout");
    };
    let order = switch (state.orders.get(orderId)) {
      case null { return #err("Order not found") };
      case (?o) o;
    };
    if (not Principal.equal(order.buyer, caller)) {
      return #err("Only the buyer can initiate checkout for this order");
    };
    if (order.status != #Pending) {
      return #err("Order is not in pending state");
    };

    let amountCents = (order.amountUsd * 100).toText();
    let parcelIdText = order.parcelId.toText();
    let orderIdText = orderId.toText();

    let bodyText =
      "payment_method_types[]=card" #
      "&line_items[0][price_data][currency]=usd" #
      "&line_items[0][price_data][unit_amount]=" # amountCents #
      "&line_items[0][price_data][product_data][name]=Land%20Parcel%20%23" # parcelIdText #
      "&line_items[0][quantity]=1" #
      "&mode=payment" #
      "&success_url=" # successUrl # "%3ForderId=" # orderIdText # "%26session_id=%7BCHECKOUT_SESSION_ID%7D" #
      "&cancel_url=" # cancelUrl # "%3ForderId=" # orderIdText #
      "&metadata[orderId]=" # orderIdText #
      "&metadata[parcelId]=" # parcelIdText #
      "&metadata[buyer]=" # caller.toText();

    try {
      let response = await (with cycles = 20_000_000_000) ic.http_request({
        url = "https://api.stripe.com/v1/checkout/sessions";
        max_response_bytes = ?4096;
        method = #post;
        headers = [
          { name = "Authorization"; value = "Bearer " # stripeSecretKey },
          { name = "Content-Type"; value = "application/x-www-form-urlencoded" },
          { name = "Idempotency-Key"; value = orderIdText # "-checkout" },
        ];
        body = ?bodyText.encodeUtf8();
        transform = null;
        is_replicated = null;
      });

      let bodyStr = switch (response.body.decodeUtf8()) {
        case null { return #err("Failed to decode Stripe response") };
        case (?t) t;
      };

      if (response.status != 200) {
        return #err("Stripe API error (" # response.status.toText() # "): " # bodyStr);
      };

      let sessionId = extractJsonField(bodyStr, "\"id\"");
      let sessionUrl = extractJsonField(bodyStr, "\"url\"");

      switch (sessionId, sessionUrl) {
        case (?sid, ?url) {
          let updated : Types.PaymentOrder = {
            order with
            stripeCheckoutSessionId = ?sid;
            updatedAt = Time.now();
          };
          state.orders.add(orderId, updated);
          #ok(url);
        };
        case _ { #err("Failed to parse Stripe session response") };
      };
    } catch (_) {
      #err("HTTP outcall to Stripe failed");
    };
  };

  /// Verifies a Stripe checkout session and on success transfers land ownership.
  public func confirmPayment(
    state : State,
    caller : Types.UserId,
    req : Types.ConfirmPaymentRequest,
    landState : LandLib.State,
  ) : async* Types.PaymentOrderResult {
    let stripeSecretKey = state.stripeSecretKey;
    if (caller.isAnonymous()) {
      return #err("Anonymous principals cannot confirm payments");
    };
    let order = switch (state.orders.get(req.orderId)) {
      case null { return #err("Order not found") };
      case (?o) o;
    };
    if (not Principal.equal(order.buyer, caller)) {
      return #err("Only the buyer can confirm this payment");
    };
    if (order.status != #Pending) {
      return #err("Order is not in pending state");
    };

    try {
      let response = await (with cycles = 20_000_000_000) ic.http_request({
        url = "https://api.stripe.com/v1/checkout/sessions/" # req.stripeCheckoutSessionId;
        max_response_bytes = ?4096;
        method = #get;
        headers = [
          { name = "Authorization"; value = "Bearer " # stripeSecretKey },
        ];
        body = null;
        transform = null;
        is_replicated = null;
      });

      let bodyStr = switch (response.body.decodeUtf8()) {
        case null { return #err("Failed to decode Stripe response") };
        case (?t) t;
      };

      if (response.status != 200) {
        return #err("Stripe API error (" # response.status.toText() # "): " # bodyStr);
      };

      let paymentStatus = extractJsonField(bodyStr, "\"payment_status\"");
      let isPaid = switch (paymentStatus) {
        case (?"paid") true;
        case _ false;
      };

      if (not isPaid) {
        let failed : Types.PaymentOrder = {
          order with
          status = #Failed;
          stripePaymentIntentId = ?req.stripePaymentIntentId;
          stripeCheckoutSessionId = ?req.stripeCheckoutSessionId;
          updatedAt = Time.now();
        };
        state.orders.add(req.orderId, failed);
        return #err("Payment not completed — Stripe status: " # (switch (paymentStatus) { case (?s) s; case null "unknown" }));
      };

      // Transfer land ownership on-chain
      switch (LandLib.buyLand(landState, caller, order.parcelId)) {
        case (#err(e)) {
          return #err("Ownership transfer failed: " # e);
        };
        case (#ok(_)) {};
      };

      let completed : Types.PaymentOrder = {
        order with
        status = #Completed;
        stripePaymentIntentId = ?req.stripePaymentIntentId;
        stripeCheckoutSessionId = ?req.stripeCheckoutSessionId;
        updatedAt = Time.now();
      };
      state.orders.add(req.orderId, completed);
      #ok(completed);
    } catch (_) {
      #err("HTTP outcall to Stripe failed");
    };
  };

  public func getPaymentOrder(
    state : State,
    caller : Types.UserId,
    orderId : Types.OrderId,
  ) : ?Types.PaymentOrder {
    switch (state.orders.get(orderId)) {
      case null null;
      case (?order) {
        if (Principal.equal(order.buyer, caller) or Principal.equal(order.seller, caller)) {
          ?order;
        } else {
          null;
        };
      };
    };
  };

  public func getMyPaymentOrders(
    state : State,
    caller : Types.UserId,
  ) : [Types.PaymentOrder] {
    state.orders.entries().filter<(Types.OrderId, Types.PaymentOrder)>(
      func((_, o)) = Principal.equal(o.buyer, caller) or Principal.equal(o.seller, caller),
    ).map<(Types.OrderId, Types.PaymentOrder), Types.PaymentOrder>(
      func((_, o)) = o,
    ).toArray();
  };

  // ── Contact Requests ───────────────────────────────────────────────────────

  public func createContactRequest(
    state : State,
    caller : Types.UserId,
    req : Types.CreateContactRequest,
    parcels : Map.Map<LandTypes.ParcelId, LandTypes.LandParcel>,
  ) : Types.ContactRequestResult {
    if (caller.isAnonymous()) {
      return #err("Anonymous principals cannot send contact requests");
    };
    let parcel = switch (parcels.get(req.parcelId)) {
      case null { return #err("Parcel not found") };
      case (?p) p;
    };
    if (Principal.equal(parcel.owner, caller)) {
      return #err("You cannot send a contact request for your own parcel");
    };
    if (req.buyerName == "") {
      return #err("Name is required");
    };
    if (req.buyerPhone == "") {
      return #err("Phone number is required");
    };
    let id = state.nextContactRequestId;
    state.nextContactRequestId += 1;
    let now = Time.now();
    let contactReq : Types.ContactRequest = {
      id;
      parcelId = req.parcelId;
      buyerId = caller;
      sellerId = parcel.owner;
      buyerName = req.buyerName;
      buyerPhone = req.buyerPhone;
      message = req.message;
      status = #Pending;
      createdAt = now;
      respondedAt = null;
      callRoomId = "";
      callStatus = #NotStarted;
      callDuration = null;
    };
    state.contactRequests.add(id, contactReq);
    #ok(contactReq);
  };

  public func respondToContactRequest(
    state : State,
    caller : Types.UserId,
    req : Types.RespondContactRequest,
  ) : Types.ContactRequestResult {
    if (caller.isAnonymous()) {
      return #err("Anonymous principals cannot respond to contact requests");
    };
    let contactReq = switch (state.contactRequests.get(req.requestId)) {
      case null { return #err("Contact request not found") };
      case (?r) r;
    };
    if (not Principal.equal(contactReq.sellerId, caller)) {
      return #err("Only the parcel owner can respond to this request");
    };
    if (contactReq.status != #Pending) {
      return #err("This request has already been responded to");
    };
    let newStatus : Types.ContactRequestStatus = if (req.accept) #Accepted else #Declined;
    let callRoomId = if (req.accept) "landchain-call-" # req.requestId.toText() else "";
    let updated : Types.ContactRequest = {
      contactReq with
      status = newStatus;
      respondedAt = ?Time.now();
      callRoomId;
    };
    state.contactRequests.add(req.requestId, updated);
    #ok(updated);
  };

  public func getMySentContactRequests(
    state : State,
    caller : Types.UserId,
  ) : [Types.ContactRequest] {
    state.contactRequests.entries().filter<(Types.ContactRequestId, Types.ContactRequest)>(
      func((_, r)) = Principal.equal(r.buyerId, caller),
    ).map<(Types.ContactRequestId, Types.ContactRequest), Types.ContactRequest>(
      func((_, r)) = r,
    ).toArray();
  };

  public func getContactRequestsForMyParcels(
    state : State,
    caller : Types.UserId,
  ) : [Types.ContactRequest] {
    state.contactRequests.entries().filter<(Types.ContactRequestId, Types.ContactRequest)>(
      func((_, r)) = Principal.equal(r.sellerId, caller),
    ).map<(Types.ContactRequestId, Types.ContactRequest), Types.ContactRequest>(
      func((_, r)) = r,
    ).toArray();
  };

  public func getContactRequestsForParcel(
    state : State,
    caller : Types.UserId,
    parcelId : Types.ParcelId,
    parcels : Map.Map<LandTypes.ParcelId, LandTypes.LandParcel>,
  ) : [Types.ContactRequest] {
    let isOwner = switch (parcels.get(parcelId)) {
      case null false;
      case (?p) Principal.equal(p.owner, caller);
    };
    if (not isOwner) { return [] };
    state.contactRequests.entries().filter<(Types.ContactRequestId, Types.ContactRequest)>(
      func((_, r)) = r.parcelId == parcelId,
    ).map<(Types.ContactRequestId, Types.ContactRequest), Types.ContactRequest>(
      func((_, r)) = r,
    ).toArray();
  };

  public func updateCallStatus(
    state : State,
    caller : Types.UserId,
    req : Types.UpdateCallStatusRequest,
  ) : Types.ContactRequestResult {
    if (caller.isAnonymous()) {
      return #err("Anonymous principals cannot update call status");
    };
    let contactReq = switch (state.contactRequests.get(req.requestId)) {
      case null { return #err("Contact request not found") };
      case (?r) r;
    };
    if (not (Principal.equal(contactReq.buyerId, caller) or Principal.equal(contactReq.sellerId, caller))) {
      return #err("Only the buyer or seller can update call status");
    };
    if (contactReq.status != #Accepted) {
      return #err("Call room is only available for accepted contact requests");
    };
    let updated : Types.ContactRequest = {
      contactReq with
      callStatus = req.status;
      callDuration = switch (req.duration) {
        case null contactReq.callDuration;
        case (?d) ?d;
      };
    };
    state.contactRequests.add(req.requestId, updated);
    #ok(updated);
  };

  public func getCallRoom(
    state : State,
    caller : Types.UserId,
    requestId : Types.ContactRequestId,
  ) : Types.CallRoomResult {
    if (caller.isAnonymous()) {
      return #err("Anonymous principals cannot access call rooms");
    };
    let contactReq = switch (state.contactRequests.get(requestId)) {
      case null { return #err("Contact request not found") };
      case (?r) r;
    };
    if (not (Principal.equal(contactReq.buyerId, caller) or Principal.equal(contactReq.sellerId, caller))) {
      return #err("Only the buyer or seller can access this call room");
    };
    if (contactReq.status != #Accepted) {
      return #err("Call room is only available for accepted contact requests");
    };
    #ok({ callRoomId = contactReq.callRoomId; callStatus = contactReq.callStatus });
  };

  // ── Internal helpers ───────────────────────────────────────────────────────

  /// Minimal JSON string field extractor — finds value of the first `"key": "stringValue"`.
  func extractJsonField(json : Text, fieldKey : Text) : ?Text {
    let keyColon = fieldKey # ":";
    let keyColonSpace = fieldKey # ": ";
    let startOpt = if (json.contains(#text keyColonSpace)) {
      findSubstringEnd(json, keyColonSpace);
    } else {
      findSubstringEnd(json, keyColon);
    };
    switch (startOpt) {
      case null null;
      case (?start) {
        let rest = textDrop(json, start);
        let trimmed = rest.trimStart(#char ' ');
        if (trimmed.size() == 0) { return null };
        let chars = trimmed.toArray();
        if (chars[0] == '\"') {
          let inner = textDrop(trimmed, 1);
          ?extractUntilQuote(inner);
        } else {
          ?extractUntilDelim(trimmed);
        };
      };
    };
  };

  func findSubstringEnd(haystack : Text, needle : Text) : ?Nat {
    let hArr = haystack.toArray();
    let nArr = needle.toArray();
    let hLen = hArr.size();
    let nLen = nArr.size();
    if (nLen == 0 or hLen < nLen) { return null };
    var i = 0;
    while (i + nLen <= hLen) {
      var match_ = true;
      var j = 0;
      while (j < nLen) {
        if (hArr[i + j] != nArr[j]) { match_ := false };
        j += 1;
      };
      if (match_) { return ?(i + nLen) };
      i += 1;
    };
    null;
  };

  func textDrop(t : Text, n : Nat) : Text {
    let arr = t.toArray();
    let len = arr.size();
    if (n >= len) { return "" };
    var result = "";
    var i = n;
    while (i < len) {
      result #= Text.fromChar(arr[i]);
      i += 1;
    };
    result;
  };

  func extractUntilQuote(t : Text) : Text {
    var result = "";
    for (c in t.toIter()) {
      if (c == '\"') { return result };
      result #= Text.fromChar(c);
    };
    result;
  };

  func extractUntilDelim(t : Text) : Text {
    var result = "";
    for (c in t.toIter()) {
      if (c == ',' or c == ' ' or c == '\n' or c == '}' or c == ']') {
        return result;
      };
      result #= Text.fromChar(c);
    };
    result;
  };
};
