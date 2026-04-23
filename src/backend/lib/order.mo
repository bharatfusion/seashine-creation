import Map "mo:core/Map";
import Types "../types/order";
import Common "../types/common";

module {
  public type OrderMap = Map.Map<Nat, Types.Order>;

  public func getAll(orders : OrderMap) : [Types.Order] {
    let pairs = orders.toArray();
    pairs.map<(Nat, Types.Order), Types.Order>(func(pair) = pair.1);
  };

  public func getById(orders : OrderMap, id : Nat) : ?Types.Order {
    orders.get(id);
  };

  public func create(
    orders : OrderMap,
    nextId : Nat,
    req : Types.CreateOrderRequest,
    now : Common.Timestamp,
  ) : Types.Order {
    let order : Types.Order = {
      id = nextId;
      productId = req.productId;
      productName = req.productName;
      quantity = req.quantity;
      totalPrice = req.totalPrice;
      customerName = req.customerName;
      customerPhone = req.customerPhone;
      customerEmail = req.customerEmail;
      shippingAddress = req.shippingAddress;
      customizationName = req.customizationName;
      customizationText = req.customizationText;
      customizationImageId = req.customizationImageId;
      paymentMethod = req.paymentMethod;
      paymentStatus = "pending";
      orderStatus = "pending";
      createdAt = now;
    };
    orders.add(nextId, order);
    order;
  };

  public func updateStatus(orders : OrderMap, id : Nat, status : Types.OrderStatus) : Bool {
    switch (orders.get(id)) {
      case null false;
      case (?existing) {
        orders.add(id, { existing with orderStatus = status });
        true;
      };
    };
  };

  public func updatePaymentStatus(orders : OrderMap, id : Nat, status : Types.PaymentStatus) : Bool {
    switch (orders.get(id)) {
      case null false;
      case (?existing) {
        orders.add(id, { existing with paymentStatus = status });
        true;
      };
    };
  };
};
