import { useEffect } from "react";
import "./styles/globals.css";
import { OrderForm } from "./features/orders/OrderForm";
import { OrdersList } from "./features/orders/OrdersList";
import { useOrders } from "./features/orders/useOrders";

export default function App() {
  const { orders, init , createOrder } = useOrders();

  useEffect(() => {
    init();
  }, [init]);

  return (
    <div className='container'>
      <h2>Order Processing</h2>
      <OrderForm createOrder={createOrder} onCreated={init} />
      <OrdersList orders={orders} />
    </div>
  );
}
