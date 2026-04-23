import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import HomepageTypes "../types/homepage";

mixin (
  accessControlState : AccessControl.AccessControlState,
  homepageContent : { var value : HomepageTypes.HomepageContent },
) {
  public query func getHomepageContent() : async HomepageTypes.HomepageContent {
    homepageContent.value;
  };

  public shared ({ caller }) func updateHomepageContent(content : HomepageTypes.HomepageContent) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update homepage content");
    };
    homepageContent.value := content;
  };
};
