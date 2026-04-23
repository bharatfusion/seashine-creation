import Map "mo:core/Map";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import OrderTypes "../types/order";
import OrderLib "../lib/order";

mixin (
  accessControlState : AccessControl.AccessControlState,
  orders : Map.Map<Nat, OrderTypes.Order>,
  nextOrderId : { var value : Nat },
) {
  // Public: anyone can create an order
  public shared func createOrder(req : OrderTypes.CreateOrderRequest) : async OrderTypes.Order {
    let id = nextOrderId.value;
    let order = OrderLib.create(orders, id, req, Time.now());
    nextOrderId.value := id + 1;
    order;
  };

  // Admin only
  public query ({ caller }) func getOrders() : async [OrderTypes.Order] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view all orders");
    };
    OrderLib.getAll(orders);
  };

  public query ({ caller }) func getOrderById(id : Nat) : async ?OrderTypes.Order {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view order details");
    };
    OrderLib.getById(orders, id);
  };

  public shared ({ caller }) func updateOrderStatus(id : Nat, status : OrderTypes.OrderStatus) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update order status");
    };
    OrderLib.updateStatus(orders, id, status);
  };

  public shared ({ caller }) func updatePaymentStatus(id : Nat, status : OrderTypes.PaymentStatus) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update payment status");
    };
    OrderLib.updatePaymentStatus(orders, id, status);
  };
};
