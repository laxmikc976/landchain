import Types "../types/land-registry";
import LandLib "../lib/land-registry";

mixin (state : LandLib.State) {

  // ── Land Registration ──────────────────────────────────────────────

  public shared ({ caller }) func registerLand(req : Types.RegisterLandRequest) : async Types.LandRegistryResult {
    LandLib.registerLand(state, caller, req);
  };

  // ── Land Queries ───────────────────────────────────────────────────

  public query func getLand(parcelId : Types.ParcelId) : async ?Types.LandParcel {
    LandLib.getLand(state, parcelId);
  };

  public query func getAllLands() : async [Types.LandParcel] {
    LandLib.getAllLands(state);
  };

  public shared query ({ caller }) func getMyLands() : async [Types.LandParcel] {
    LandLib.getMyLands(state, caller);
  };

  public query func getMarketplaceLands() : async [Types.LandParcel] {
    LandLib.getMarketplaceLands(state);
  };

  // ── Marketplace ────────────────────────────────────────────────────

  public shared ({ caller }) func listLandForSale(parcelId : Types.ParcelId, price : Nat) : async Types.LandRegistryResult {
    LandLib.listLandForSale(state, caller, parcelId, price);
  };

  public shared ({ caller }) func delistLand(parcelId : Types.ParcelId) : async Types.LandRegistryResult {
    LandLib.delistLand(state, caller, parcelId);
  };

  public shared ({ caller }) func buyLand(parcelId : Types.ParcelId) : async Types.TransactionResult {
    LandLib.buyLand(state, caller, parcelId);
  };

  // ── Transaction History ────────────────────────────────────────────

  public query func getLandHistory(parcelId : Types.ParcelId) : async [Types.Transaction] {
    LandLib.getLandHistory(state, parcelId);
  };

  // ── User Profiles ──────────────────────────────────────────────────

  public query func getUserProfile(userId : Types.UserId) : async ?Types.UserProfile {
    LandLib.getUserProfile(state, userId);
  };

  public shared ({ caller }) func updateUserProfile(req : Types.UpdateProfileRequest) : async Types.UserProfileResult {
    LandLib.updateUserProfile(state, caller, req);
  };

  // ── Search ─────────────────────────────────────────────────────────

  public query func searchLands(keyword : Text) : async [Types.LandParcel] {
    LandLib.searchLands(state, keyword);
  };

  public query func searchLandsByPriceRange(minPrice : Nat, maxPrice : Nat) : async [Types.LandParcel] {
    LandLib.searchLandsByPriceRange(state, minPrice, maxPrice);
  };

  public query func searchLandsBySize(minSize : Float, maxSize : Float) : async [Types.LandParcel] {
    LandLib.searchLandsBySize(state, minSize, maxSize);
  };

  // ── Admin ──────────────────────────────────────────────────────────

  public shared ({ caller }) func addAdmin(newAdmin : Types.UserId) : async Bool {
    LandLib.addAdmin(state, caller, newAdmin);
  };

  public shared ({ caller }) func verifyLand(parcelId : Types.ParcelId) : async Types.LandRegistryResult {
    LandLib.verifyLand(state, caller, parcelId);
  };

  public shared ({ caller }) func rejectLand(parcelId : Types.ParcelId, reason : Text) : async Types.LandRegistryResult {
    LandLib.rejectLand(state, caller, parcelId, reason);
  };

  public query func isAdmin(userId : Types.UserId) : async Bool {
    LandLib.isAdmin(state, userId);
  };

};
