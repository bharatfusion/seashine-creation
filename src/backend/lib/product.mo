import Map "mo:core/Map";
import Types "../types/product";
import Common "../types/common";

module {
  public type ProductMap = Map.Map<Nat, Types.Product>;

  public func getAll(products : ProductMap) : [Types.Product] {
    let pairs = products.toArray();
    pairs.map<(Nat, Types.Product), Types.Product>(func(pair) = pair.1);
  };

  public func getById(products : ProductMap, id : Nat) : ?Types.Product {
    products.get(id);
  };

  public func getByCategory(products : ProductMap, category : Types.Category) : [Types.Product] {
    let pairs = products.toArray();
    let filtered = pairs.filter(func(pair : (Nat, Types.Product)) : Bool { pair.1.category == category and pair.1.isActive });
    filtered.map<(Nat, Types.Product), Types.Product>(func(pair) = pair.1);
  };

  public func getFeatured(products : ProductMap) : [Types.Product] {
    let pairs = products.toArray();
    let filtered = pairs.filter(func(pair : (Nat, Types.Product)) : Bool { pair.1.isFeatured and pair.1.isActive });
    filtered.map<(Nat, Types.Product), Types.Product>(func(pair) = pair.1);
  };

  public func create(
    products : ProductMap,
    nextId : Nat,
    product : Types.Product,
  ) : Nat {
    let newProduct = { product with id = nextId };
    products.add(nextId, newProduct);
    nextId;
  };

  public func update(products : ProductMap, product : Types.Product) : Bool {
    switch (products.get(product.id)) {
      case null false;
      case (?_) {
        products.add(product.id, product);
        true;
      };
    };
  };

  public func delete(products : ProductMap, id : Nat) : Bool {
    switch (products.get(id)) {
      case null false;
      case (?_) {
        products.remove(id);
        true;
      };
    };
  };

  public func seedSamples(products : ProductMap, startId : Nat, now : Common.Timestamp) {
    let samples : [Types.Product] = [
      {
        id = startId;
        name = "Resin Keychain";
        description = "Handcrafted resin keychain with vibrant colors. Perfect personalized gift.";
        category = "keychain";
        basePrice = 29900;
        discountPercent = 0;
        images = [];
        isActive = true;
        isFeatured = true;
        createdAt = now;
      },
      {
        id = startId + 1;
        name = "Resin Nameplate";
        description = "Custom resin nameplate for your home or office. Fully personalized with your name.";
        category = "nameplate";
        basePrice = 79900;
        discountPercent = 10;
        images = [];
        isActive = true;
        isFeatured = true;
        createdAt = now;
      },
      {
        id = startId + 2;
        name = "Resin Photo Frame";
        description = "Beautiful resin photo frame preserving your cherished memories in art.";
        category = "photoframe";
        basePrice = 99900;
        discountPercent = 0;
        images = [];
        isActive = true;
        isFeatured = true;
        createdAt = now;
      },
    ];
    for (product in samples.values()) {
      products.add(product.id, product);
    };
  };
};
