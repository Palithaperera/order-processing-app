import { useState } from "react";
import type { Order } from "../api/types";

export function useOrdersState(initial: Order[] = []) {
  const [orders, setOrders] = useState<Order[]>(initial);

  function upsert(order: Order) {
    setOrders((prev) => {
      const idx = prev.findIndex((o) => o.id === order.id);
      if (idx === -1) return [order, ...prev];
      const copy = [...prev];
      copy[idx] = order;
      return copy;
    });
  }

  return { orders, setOrders, upsert } as const;
}
