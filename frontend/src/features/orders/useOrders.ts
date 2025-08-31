import { useCallback, useEffect } from "react";
import {
  createOrder as apiCreate,
  listOrders,
  connectSSE,
} from "../../api/client";
import { useOrdersState } from "../../store/orders.store";

type OrderCreatedEvt = {
  type: "OrderCreated";
  order: {
    id: string;
    customerName: string;
    productId: 1 | 2 | 3 | 4;
    status: "Pending" | "Processing" | "Completed";
  };
};
type OrderStatusChangedEvt = {
  type: "OrderStatusChanged";
  orderId: string;
  status: "Pending" | "Processing" | "Completed";
};
type SSEMessage = OrderCreatedEvt | OrderStatusChangedEvt;

export function useOrders() {
  const { orders, setOrders, upsert } = useOrdersState([]);

  const init = useCallback(async () => {
    const data = await listOrders();
    setOrders(data);
  }, [setOrders]);

  useEffect(() => {
    const es = connectSSE();

    es.onmessage = (evt) => {
      let data: SSEMessage | null = null;
      try {
        data = JSON.parse(evt.data);
      } catch {
        return;
      }

      if (data?.type === "OrderCreated") {
        upsert(data.order);
      } else if (data?.type === "OrderStatusChanged") {
        setOrders((prev) =>
          prev.map((o) =>
            o.id === data.orderId ? { ...o, status: data.status } : o
          )
        );
      }
    };

    return () => es.close();
  }, [setOrders, upsert]);

  const createOrder = useCallback(apiCreate, []);

  return { orders, init, createOrder } as const;
}
