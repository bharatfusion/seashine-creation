import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Storage "mo:caffeineai-object-storage/Storage";
import SettingsTypes "../types/settings";
import BannerLib "../lib/banner";

mixin (
  accessControlState : AccessControl.AccessControlState,
  banners : Map.Map<Nat, SettingsTypes.Banner>,
  nextBannerId : { var value : Nat },
) {
  public query func getBanners() : async [SettingsTypes.Banner] {
    BannerLib.getActive(banners);
  };

  public query ({ caller }) func getAllBanners() : async [SettingsTypes.Banner] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view all banners");
    };
    BannerLib.getAll(banners);
  };

  public shared ({ caller }) func createBanner(
    title : Text,
    subtitle : Text,
    imageId : Storage.ExternalBlob,
    linkUrl : Text,
    isActive : Bool,
    order : Nat,
  ) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create banners");
    };
    let id = nextBannerId.value;
    let resultId = BannerLib.create(banners, id, title, subtitle, imageId, linkUrl, isActive, order);
    nextBannerId.value := id + 1;
    resultId;
  };

  public shared ({ caller }) func updateBanner(banner : SettingsTypes.Banner) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update banners");
    };
    BannerLib.update(banners, banner);
  };

  public shared ({ caller }) func deleteBanner(id : Nat) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete banners");
    };
    BannerLib.delete(banners, id);
  };
};
