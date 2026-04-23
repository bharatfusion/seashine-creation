import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import SettingsTypes "../types/settings";

mixin (
  accessControlState : AccessControl.AccessControlState,
  siteSettings : { var value : SettingsTypes.SiteSettings },
) {
  public query func getSiteSettings() : async SettingsTypes.SiteSettings {
    siteSettings.value;
  };

  public shared ({ caller }) func updateSiteSettings(settings : SettingsTypes.SiteSettings) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update site settings");
    };
    siteSettings.value := settings;
  };
};
