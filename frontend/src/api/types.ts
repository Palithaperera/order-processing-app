export type OrderStatus = "Pending" | "Processing" | "Completed";
export interface Order {
  id: string;
  customerName: string;
  productId: 1 | 2 | 3 | 4;
  status: OrderStatus;
}
export interface CreateOrderRequest {
  customerName: string;
  productId: 1 | 2 | 3 | 4;
}
