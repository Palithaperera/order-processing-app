import { broadcast } from "../infra/sse";
import { store } from "../infra/inMemoryStore";
import { Order, OrderStatus, ProductId } from "../domain/order";
import { newId } from "../utils/id";

export class OrdersService {
  create(customerName: string, productId: ProductId): Order {
    const order: Order = {
      id: newId(),
      customerName,
      productId,
      status: "Pending",
    };
    store.set(order);
    broadcast({ type: "OrderCreated", order });
    this.scheduleProgress(order.id);
    return order;
  }

  list(): Order[] {
    return store.getAll();
  }

  private updateStatus(id: string, status: OrderStatus) {
    const existing = store.get(id);
    if (!existing) return;
    existing.status = status;
    store.set(existing);
    broadcast({ type: "OrderStatusChanged", orderId: id, status });
  }

  private scheduleProgress(id: string) {
    setTimeout(() => this.updateStatus(id, "Processing"), 2000);
    setTimeout(() => this.updateStatus(id, "Completed"), 10000); // 2s + 8s
  }
}

export const ordersService = new OrdersService();
