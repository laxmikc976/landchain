import Common "common";

module {
  public type UserId = Common.UserId;
  public type ParcelId = Common.ParcelId;
  public type TransactionId = Common.TransactionId;
  public type Timestamp = Common.Timestamp;

  public type ParcelStatus = {
    #Available;
    #Pending;
    #Sold;
    #Rejected;
  };

  public type TransactionType = {
    #Register;
    #Transfer;
    #List;
    #Delist;
    #Verify;
    #Reject;
  };

  public type LandParcel = {
    id : ParcelId;
    title : Text;
    locationDescription : Text;
    latitude : Float;
    longitude : Float;
    sizeAcres : Float;
    price : Nat;
    description : Text;
    status : ParcelStatus;
    owner : UserId;
    registrationTimestamp : Timestamp;
    documents : [Text];
  };

  public type Transaction = {
    id : TransactionId;
    parcelId : ParcelId;
    fromOwner : ?UserId;
    toOwner : UserId;
    price : Nat;
    timestamp : Timestamp;
    transactionType : TransactionType;
    note : ?Text;
  };

  public type UserProfile = {
    principal : UserId;
    name : Text;
    email : Text;
    registeredParcels : [ParcelId];
    ownedParcels : [ParcelId];
  };

  public type RegisterLandRequest = {
    title : Text;
    locationDescription : Text;
    latitude : Float;
    longitude : Float;
    sizeAcres : Float;
    price : Nat;
    description : Text;
    documents : [Text];
  };

  public type UpdateProfileRequest = {
    name : Text;
    email : Text;
  };

  public type SearchFilters = {
    keyword : ?Text;
    minPrice : ?Nat;
    maxPrice : ?Nat;
    minSize : ?Float;
    maxSize : ?Float;
  };

  public type LandRegistryResult = {
    #ok : LandParcel;
    #err : Text;
  };

  public type TransactionResult = {
    #ok : Transaction;
    #err : Text;
  };

  public type UserProfileResult = {
    #ok : UserProfile;
    #err : Text;
  };
};
