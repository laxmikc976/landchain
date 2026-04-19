import Types "../types/land-registry";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Text "mo:core/Text";

module {
  public type State = {
    parcels : Map.Map<Types.ParcelId, Types.LandParcel>;
    transactions : Map.Map<Types.TransactionId, Types.Transaction>;
    userProfiles : Map.Map<Types.UserId, Types.UserProfile>;
    adminSet : List.List<Types.UserId>;
    var nextParcelId : Types.ParcelId;
    var nextTransactionId : Types.TransactionId;
  };

  // ── Helpers ────────────────────────────────────────────────────────────────

  func recordTx(
    state : State,
    parcelId : Types.ParcelId,
    from : ?Types.UserId,
    to : Types.UserId,
    price : Nat,
    txType : Types.TransactionType,
    note : ?Text,
  ) : Types.Transaction {
    let id = state.nextTransactionId;
    state.nextTransactionId += 1;
    let tx : Types.Transaction = {
      id;
      parcelId;
      fromOwner = from;
      toOwner = to;
      price;
      timestamp = Time.now();
      transactionType = txType;
      note;
    };
    state.transactions.add(id, tx);
    tx;
  };

  func getOrCreateProfile(state : State, userId : Types.UserId) : Types.UserProfile {
    switch (state.userProfiles.get(userId)) {
      case (?p) p;
      case null {
        let p : Types.UserProfile = {
          principal = userId;
          name = "";
          email = "";
          registeredParcels = [];
          ownedParcels = [];
        };
        state.userProfiles.add(userId, p);
        p;
      };
    };
  };

  func addParcelToProfile(
    state : State,
    userId : Types.UserId,
    parcelId : Types.ParcelId,
    field : { #registered; #owned },
  ) {
    let profile = getOrCreateProfile(state, userId);
    let updated : Types.UserProfile = switch field {
      case (#registered) {
        { profile with registeredParcels = profile.registeredParcels.concat([parcelId]) };
      };
      case (#owned) {
        { profile with ownedParcels = profile.ownedParcels.concat([parcelId]) };
      };
    };
    state.userProfiles.add(userId, updated);
  };

  func removeParcelFromOwned(state : State, userId : Types.UserId, parcelId : Types.ParcelId) {
    switch (state.userProfiles.get(userId)) {
      case null {};
      case (?profile) {
        let updated : Types.UserProfile = {
          profile with
          ownedParcels = profile.ownedParcels.filter(func(id : Types.ParcelId) : Bool {
            id != parcelId
          });
        };
        state.userProfiles.add(userId, updated);
      };
    };
  };

  // ── State Init ─────────────────────────────────────────────────────────────

  public func newState() : State {
    let state : State = {
      parcels = Map.empty<Types.ParcelId, Types.LandParcel>();
      transactions = Map.empty<Types.TransactionId, Types.Transaction>();
      userProfiles = Map.empty<Types.UserId, Types.UserProfile>();
      adminSet = List.empty<Types.UserId>();
      var nextParcelId = 0;
      var nextTransactionId = 0;
    };
    seedDemoData(state);
    state;
  };

  // ── Seed Data ──────────────────────────────────────────────────────────────

  func seedDemoData(state : State) {
    let systemPrincipal = Principal.fromText("aaaaa-aa");
    let now = Time.now();

    let seedParcels : [(Text, Text, Float, Float, Float, Nat, Text)] = [
      ("Greenfield Estate", "123 Maple Avenue, Midwest Plains", 41.8781, -87.6298, 12.5, 850_000, "Prime agricultural land with water access"),
      ("Sunset Ridge", "456 Mountain View Rd, Western Highlands", 37.3861, -122.0839, 5.2, 425_000, "Scenic hillside plot with panoramic views"),
      ("Riverside Plot", "789 River Bend, Southern Delta", 29.9511, -90.0715, 8.0, 620_000, "Fertile riverside land near transportation hub"),
      ("Urban Commercial Lot", "321 Downtown Blvd, Metro District", 40.7128, -74.0060, 1.1, 1_200_000, "High-traffic commercial zone in city center"),
      ("Forest Acres", "654 Pinewood Trail, Northern Territory", 47.6062, -122.3321, 25.0, 390_000, "Pristine forested land with logging rights"),
    ];

    for ((title, loc, lat, lng, size, price, desc) in seedParcels.vals()) {
      let id = state.nextParcelId;
      state.nextParcelId += 1;
      let parcel : Types.LandParcel = {
        id;
        title;
        locationDescription = loc;
        latitude = lat;
        longitude = lng;
        sizeAcres = size;
        price;
        description = desc;
        status = #Available;
        owner = systemPrincipal;
        registrationTimestamp = now;
        documents = [];
      };
      state.parcels.add(id, parcel);
      let txId = state.nextTransactionId;
      state.nextTransactionId += 1;
      let tx : Types.Transaction = {
        id = txId;
        parcelId = id;
        fromOwner = null;
        toOwner = systemPrincipal;
        price;
        timestamp = now;
        transactionType = #Register;
        note = ?("Seed: " # title);
      };
      state.transactions.add(txId, tx);
    };
  };

  // ── Land Registration ──────────────────────────────────────────────────────

  public func registerLand(
    state : State,
    caller : Types.UserId,
    req : Types.RegisterLandRequest,
  ) : Types.LandRegistryResult {
    if (caller.isAnonymous()) {
      return #err("Anonymous principals cannot register land");
    };
    let id = state.nextParcelId;
    state.nextParcelId += 1;
    let parcel : Types.LandParcel = {
      id;
      title = req.title;
      locationDescription = req.locationDescription;
      latitude = req.latitude;
      longitude = req.longitude;
      sizeAcres = req.sizeAcres;
      price = req.price;
      description = req.description;
      status = #Pending;
      owner = caller;
      registrationTimestamp = Time.now();
      documents = req.documents;
    };
    state.parcels.add(id, parcel);
    ignore recordTx(state, id, null, caller, req.price, #Register, null);
    addParcelToProfile(state, caller, id, #registered);
    addParcelToProfile(state, caller, id, #owned);
    #ok(parcel);
  };

  // ── Queries ────────────────────────────────────────────────────────────────

  public func getLand(state : State, parcelId : Types.ParcelId) : ?Types.LandParcel {
    state.parcels.get(parcelId);
  };

  public func getAllLands(state : State) : [Types.LandParcel] {
    state.parcels.entries().map<(Types.ParcelId, Types.LandParcel), Types.LandParcel>(
      func((_, p)) = p,
    ).toArray();
  };

  public func getMyLands(state : State, caller : Types.UserId) : [Types.LandParcel] {
    state.parcels.entries().filter<(Types.ParcelId, Types.LandParcel)>(
      func((_, p)) = Principal.equal(p.owner, caller),
    ).map<(Types.ParcelId, Types.LandParcel), Types.LandParcel>(
      func((_, p)) = p,
    ).toArray();
  };

  public func getMarketplaceLands(state : State) : [Types.LandParcel] {
    state.parcels.entries().filter<(Types.ParcelId, Types.LandParcel)>(
      func((_, p)) = p.status == #Available,
    ).map<(Types.ParcelId, Types.LandParcel), Types.LandParcel>(
      func((_, p)) = p,
    ).toArray();
  };

  // ── Marketplace ────────────────────────────────────────────────────────────

  public func listLandForSale(
    state : State,
    caller : Types.UserId,
    parcelId : Types.ParcelId,
    price : Nat,
  ) : Types.LandRegistryResult {
    switch (state.parcels.get(parcelId)) {
      case null { #err("Parcel not found") };
      case (?parcel) {
        if (not Principal.equal(parcel.owner, caller)) {
          return #err("Only the owner can list this parcel for sale");
        };
        if (parcel.status == #Sold) {
          return #err("Sold parcels cannot be relisted");
        };
        let updated : Types.LandParcel = { parcel with status = #Available; price };
        state.parcels.add(parcelId, updated);
        ignore recordTx(state, parcelId, ?caller, caller, price, #List, null);
        #ok(updated);
      };
    };
  };

  public func delistLand(
    state : State,
    caller : Types.UserId,
    parcelId : Types.ParcelId,
  ) : Types.LandRegistryResult {
    switch (state.parcels.get(parcelId)) {
      case null { #err("Parcel not found") };
      case (?parcel) {
        if (not Principal.equal(parcel.owner, caller)) {
          return #err("Only the owner can delist this parcel");
        };
        if (parcel.status != #Available) {
          return #err("Parcel is not currently listed for sale");
        };
        let updated : Types.LandParcel = { parcel with status = #Pending };
        state.parcels.add(parcelId, updated);
        ignore recordTx(state, parcelId, ?caller, caller, parcel.price, #Delist, null);
        #ok(updated);
      };
    };
  };

  public func buyLand(
    state : State,
    caller : Types.UserId,
    parcelId : Types.ParcelId,
  ) : Types.TransactionResult {
    if (caller.isAnonymous()) {
      return #err("Anonymous principals cannot buy land");
    };
    switch (state.parcels.get(parcelId)) {
      case null { #err("Parcel not found") };
      case (?parcel) {
        if (parcel.status != #Available) {
          return #err("Parcel is not available for purchase");
        };
        if (Principal.equal(parcel.owner, caller)) {
          return #err("You already own this parcel");
        };
        let previousOwner = parcel.owner;
        let updated : Types.LandParcel = { parcel with status = #Sold; owner = caller };
        state.parcels.add(parcelId, updated);
        removeParcelFromOwned(state, previousOwner, parcelId);
        addParcelToProfile(state, caller, parcelId, #owned);
        let tx = recordTx(state, parcelId, ?previousOwner, caller, parcel.price, #Transfer, null);
        #ok(tx);
      };
    };
  };

  // ── Transaction History ────────────────────────────────────────────────────

  public func getLandHistory(state : State, parcelId : Types.ParcelId) : [Types.Transaction] {
    state.transactions.entries().filter<(Types.TransactionId, Types.Transaction)>(
      func((_, tx)) = tx.parcelId == parcelId,
    ).map<(Types.TransactionId, Types.Transaction), Types.Transaction>(
      func((_, tx)) = tx,
    ).toArray();
  };

  // ── User Profiles ──────────────────────────────────────────────────────────

  public func getUserProfile(state : State, userId : Types.UserId) : ?Types.UserProfile {
    state.userProfiles.get(userId);
  };

  public func updateUserProfile(
    state : State,
    caller : Types.UserId,
    req : Types.UpdateProfileRequest,
  ) : Types.UserProfileResult {
    if (caller.isAnonymous()) {
      return #err("Anonymous principals cannot update profiles");
    };
    let existing = getOrCreateProfile(state, caller);
    let updated : Types.UserProfile = { existing with name = req.name; email = req.email };
    state.userProfiles.add(caller, updated);
    #ok(updated);
  };

  // ── Search ─────────────────────────────────────────────────────────────────

  public func searchLands(state : State, keyword : Text) : [Types.LandParcel] {
    let lower = keyword.toLower();
    state.parcels.entries().filter<(Types.ParcelId, Types.LandParcel)>(
      func((_, p)) {
        p.title.toLower().contains(#text lower) or
        p.locationDescription.toLower().contains(#text lower)
      },
    ).map<(Types.ParcelId, Types.LandParcel), Types.LandParcel>(
      func((_, p)) = p,
    ).toArray();
  };

  public func searchLandsByPriceRange(state : State, minPrice : Nat, maxPrice : Nat) : [Types.LandParcel] {
    state.parcels.entries().filter<(Types.ParcelId, Types.LandParcel)>(
      func((_, p)) = p.price >= minPrice and p.price <= maxPrice,
    ).map<(Types.ParcelId, Types.LandParcel), Types.LandParcel>(
      func((_, p)) = p,
    ).toArray();
  };

  public func searchLandsBySize(state : State, minSize : Float, maxSize : Float) : [Types.LandParcel] {
    state.parcels.entries().filter<(Types.ParcelId, Types.LandParcel)>(
      func((_, p)) = p.sizeAcres >= minSize and p.sizeAcres <= maxSize,
    ).map<(Types.ParcelId, Types.LandParcel), Types.LandParcel>(
      func((_, p)) = p,
    ).toArray();
  };

  // ── Admin ──────────────────────────────────────────────────────────────────

  public func isAdmin(state : State, principal : Types.UserId) : Bool {
    state.adminSet.find(func(p : Types.UserId) : Bool { Principal.equal(p, principal) }) != null;
  };

  public func addAdmin(state : State, caller : Types.UserId, newAdmin : Types.UserId) : Bool {
    if (not isAdmin(state, caller)) {
      return false;
    };
    if (isAdmin(state, newAdmin)) {
      return true;
    };
    state.adminSet.add(newAdmin);
    true;
  };

  public func verifyLand(
    state : State,
    caller : Types.UserId,
    parcelId : Types.ParcelId,
  ) : Types.LandRegistryResult {
    if (not isAdmin(state, caller)) {
      return #err("Only admins can verify land registrations");
    };
    switch (state.parcels.get(parcelId)) {
      case null { #err("Parcel not found") };
      case (?parcel) {
        if (parcel.status != #Pending) {
          return #err("Only pending parcels can be verified");
        };
        let updated : Types.LandParcel = { parcel with status = #Available };
        state.parcels.add(parcelId, updated);
        ignore recordTx(state, parcelId, ?caller, parcel.owner, parcel.price, #Verify, ?("Verified by admin"));
        #ok(updated);
      };
    };
  };

  public func rejectLand(
    state : State,
    caller : Types.UserId,
    parcelId : Types.ParcelId,
    reason : Text,
  ) : Types.LandRegistryResult {
    if (not isAdmin(state, caller)) {
      return #err("Only admins can reject land registrations");
    };
    switch (state.parcels.get(parcelId)) {
      case null { #err("Parcel not found") };
      case (?parcel) {
        if (parcel.status != #Pending) {
          return #err("Only pending parcels can be rejected");
        };
        let updated : Types.LandParcel = { parcel with status = #Rejected };
        state.parcels.add(parcelId, updated);
        ignore recordTx(state, parcelId, ?caller, parcel.owner, 0, #Reject, ?reason);
        #ok(updated);
      };
    };
  };
};
