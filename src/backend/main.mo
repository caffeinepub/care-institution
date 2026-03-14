import Array "mo:core/Array";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import MixinStorage "blob-storage/Mixin";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type UserProfile = {
    userId : Text;
    name : Text;
    mobileNumber : Text;
    role : AccessControl.UserRole;
    preferredLanguage : Text;
    createdAt : Time.Time;
  };

  let users = Map.empty<Text, UserProfile>();
  let principalToUserId = Map.empty<Principal, Text>();

  include MixinStorage();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  func getUserIdFromCaller(caller : Principal) : ?Text {
    principalToUserId.get(caller);
  };

  public shared ({ caller }) func registerUser(name : Text, mobile : Text, language : Text) : async ?Text {
    let userId = mobile;

    if (users.containsKey(userId)) {
      return null;
    };

    let userProfile : UserProfile = {
      userId;
      name;
      mobileNumber = mobile;
      role = #user;
      preferredLanguage = language;
      createdAt = Time.now();
    };

    users.add(userId, userProfile);
    principalToUserId.add(caller, userId);
    ?userId;
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    switch (getUserIdFromCaller(caller)) {
      case null { null };
      case (?userId) { users.get(userId) };
    };
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    switch (getUserIdFromCaller(caller)) {
      case null { Runtime.trap("User does not exist") };
      case (?userId) { users.add(userId, profile) };
    };
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    switch (getUserIdFromCaller(user)) {
      case null { null };
      case (?userId) { users.get(userId) };
    };
  };
};
