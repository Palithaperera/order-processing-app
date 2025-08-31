import { OrdersService } from "../services/orders.service";

describe("OrdersService", () => {
  it("creates an order in Pending", () => {
    const svc = new OrdersService();
    const order = svc.create("Alice", 1);
    expect(order.status).toBe("Pending");
  });
});
