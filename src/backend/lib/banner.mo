import Map "mo:core/Map";
import Time "mo:core/Time";
import Storage "mo:caffeineai-object-storage/Storage";
import Types "../types/settings";

module {
  public type BannerMap = Map.Map<Nat, Types.Banner>;

  public func getActive(banners : BannerMap) : [Types.Banner] {
    let pairs = banners.toArray();
    let active = pairs.filter(func(pair : (Nat, Types.Banner)) : Bool { pair.1.isActive });
    active.map<(Nat, Types.Banner), Types.Banner>(func(pair) = pair.1);
  };

  public func getAll(banners : BannerMap) : [Types.Banner] {
    let pairs = banners.toArray();
    pairs.map<(Nat, Types.Banner), Types.Banner>(func(pair) = pair.1);
  };

  public func getById(banners : BannerMap, id : Nat) : ?Types.Banner {
    banners.get(id);
  };

  public func create(
    banners : BannerMap,
    nextId : Nat,
    title : Text,
    subtitle : Text,
    imageId : Storage.ExternalBlob,
    linkUrl : Text,
    isActive : Bool,
    order : Nat,
  ) : Nat {
    let banner : Types.Banner = {
      id = nextId;
      title;
      subtitle;
      imageId;
      linkUrl;
      isActive;
      order;
      createdAt = Time.now();
    };
    banners.add(nextId, banner);
    nextId;
  };

  public func update(banners : BannerMap, banner : Types.Banner) : Bool {
    switch (banners.get(banner.id)) {
      case null false;
      case (?_) {
        banners.add(banner.id, banner);
        true;
      };
    };
  };

  public func delete(banners : BannerMap, id : Nat) : Bool {
    switch (banners.get(id)) {
      case null false;
      case (?_) {
        banners.remove(id);
        true;
      };
    };
  };
};
