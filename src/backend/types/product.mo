import Storage "mo:caffeineai-object-storage/Storage";
import Common "common";

module {
  public type Category = Text; // "keychain" | "nameplate" | "photoframe"

  public type Product = {
    id : Nat;
    name : Text;
    description : Text;
    category : Category;
    basePrice : Nat; // in paise (INR * 100)
    discountPercent : Nat; // 0-100
    images : [Storage.ExternalBlob];
    isActive : Bool;
    isFeatured : Bool;
    createdAt : Common.Timestamp;
  };
};
