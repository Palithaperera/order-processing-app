export type ProductId = 1 | 2 | 3 | 4;
export type OrderStatus = "Pending" | "Processing" | "Completed";

export interface Order {
  id: string;
  customerName: string;
  productId: ProductId;
  status: OrderStatus;
}

export const PRODUCTS = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Phone", price: 699 },
  { id: 3, name: "Headphones", price: 199 },
  { id: 4, name: "Tablet", price: 499 },
] as const;
