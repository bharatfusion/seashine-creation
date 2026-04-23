import Map "mo:core/Map";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Storage "mo:caffeineai-object-storage/Storage";
import Types "../types/product";
import ProductLib "../lib/product";

mixin (
  accessControlState : AccessControl.AccessControlState,
  products : Map.Map<Nat, Types.Product>,
  nextProductId : { var value : Nat },
) {
  // Public queries
  public query func getProducts() : async [Types.Product] {
    ProductLib.getAll(products);
  };

  public query func getProductById(id : Nat) : async ?Types.Product {
    ProductLib.getById(products, id);
  };

  public query func getProductsByCategory(category : Types.Category) : async [Types.Product] {
    ProductLib.getByCategory(products, category);
  };

  public query func getFeaturedProducts() : async [Types.Product] {
    ProductLib.getFeatured(products);
  };

  // Admin updates
  public shared ({ caller }) func createProduct(
    name : Text,
    description : Text,
    category : Types.Category,
    basePrice : Nat,
    discountPercent : Nat,
    images : [Storage.ExternalBlob],
    isActive : Bool,
    isFeatured : Bool,
  ) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create products");
    };
    let id = nextProductId.value;
    let product : Types.Product = {
      id;
      name;
      description;
      category;
      basePrice;
      discountPercent;
      images;
      isActive;
      isFeatured;
      createdAt = Time.now();
    };
    let resultId = ProductLib.create(products, id, product);
    nextProductId.value := id + 1;
    resultId;
  };

  public shared ({ caller }) func updateProduct(product : Types.Product) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    ProductLib.update(products, product);
  };

  public shared ({ caller }) func deleteProduct(id : Nat) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };
    ProductLib.delete(products, id);
  };

  public shared func initProducts() : async () {
    if (products.size() == 0) {
      ProductLib.seedSamples(products, 1, Time.now());
      nextProductId.value := 4;
    };
  };
};
