import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type SiteSettings = {
    logoImageId : ?Storage.ExternalBlob;
    brandName : Text;
    tagline : Text;
    phone : Text;
    email : Text;
    address : Text;
    whatsappNumber : Text;
    instagramUrl : Text;
    facebookUrl : Text;
  };

  public type Banner = {
    id : Nat;
    title : Text;
    subtitle : Text;
    imageId : Storage.ExternalBlob;
    linkUrl : Text;
    isActive : Bool;
    order : Nat;
    createdAt : Int;
  };
};
