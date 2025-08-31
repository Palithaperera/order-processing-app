import type { CreateOrderRequest, Order } from "./types";
const BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:4000";

export async function listOrders(): Promise<Order[]> {
  const res = await fetch(`${BASE}/orders`);
  return res.json();
}

export async function createOrder(payload: CreateOrderRequest): Promise<Order> {
  const res = await fetch(`${BASE}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to create order");
  return res.json();
}

export function connectSSE(): EventSource {
  return new EventSource(`${BASE}/events`);
}
