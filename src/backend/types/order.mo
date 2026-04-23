import Storage "mo:caffeineai-object-storage/Storage";
import Common "common";

module {
  public type PaymentMethod = Text; // "cod" | "razorpay"
  public type PaymentStatus = Text; // "pending" | "paid" | "failed"
  public type OrderStatus = Text; // "pending" | "confirmed" | "shipped" | "delivered" | "cancelled"

  public type Order = {
    id : Nat;
    productId : Nat;
    productName : Text;
    quantity : Nat;
    totalPrice : Nat; // in paise
    customerName : Text;
    customerPhone : Text;
    customerEmail : Text;
    shippingAddress : Text;
    customizationName : Text;
    customizationText : Text;
    customizationImageId : ?Storage.ExternalBlob;
    paymentMethod : PaymentMethod;
    paymentStatus : PaymentStatus;
    orderStatus : OrderStatus;
    createdAt : Common.Timestamp;
  };

  public type CreateOrderRequest = {
    productId : Nat;
    productName : Text;
    quantity : Nat;
    totalPrice : Nat;
    customerName : Text;
    customerPhone : Text;
    customerEmail : Text;
    shippingAddress : Text;
    customizationName : Text;
    customizationText : Text;
    customizationImageId : ?Storage.ExternalBlob;
    paymentMethod : PaymentMethod;
  };
};
