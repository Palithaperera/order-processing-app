export type OrderEvent =
  | { type: "OrderCreated"; orderId: string }
  | {
      type: "OrderStatusChanged";
      orderId: string;
      status: "Pending" | "Processing" | "Completed";
    };
