import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";

mixin (
  accessControlState : AccessControl.AccessControlState,
) {
  public query ({ caller }) func getAdmins() : async [Text] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view admin list");
    };
    let allEntries = accessControlState.userRoles.toArray();
    let adminEntries = allEntries.filter(func(pair : (Principal, AccessControl.UserRole)) : Bool {
      pair.1 == #admin
    });
    adminEntries.map<(Principal, AccessControl.UserRole), Text>(func(pair) = pair.0.toText());
  };

  public shared ({ caller }) func addAdmin(principalText : Text) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can add admins");
    };
    let newAdmin = Principal.fromText(principalText);
    accessControlState.userRoles.add(newAdmin, #admin);
    true;
  };

  public shared ({ caller }) func removeAdmin(principalText : Text) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can remove admins");
    };
    let targetAdmin = Principal.fromText(principalText);
    if (Principal.equal(caller, targetAdmin)) {
      Runtime.trap("Cannot remove yourself as admin");
    };
    switch (accessControlState.userRoles.get(targetAdmin)) {
      case null false;
      case (?_) {
        accessControlState.userRoles.add(targetAdmin, #user);
        true;
      };
    };
  };
};
