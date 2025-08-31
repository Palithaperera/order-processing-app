import { Order } from "../domain/order";

class InMemoryStore {
  private orders = new Map<string, Order>();

  getAll(): Order[] {
    return Array.from(this.orders.values());
  }
  get(id: string): Order | undefined {
    return this.orders.get(id);
  }
  set(order: Order) {
    this.orders.set(order.id, order);
  }
}

export const store = new InMemoryStore();
