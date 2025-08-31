import type { Order } from "../../api/types";

export function OrdersList({ orders }: { orders: Order[] }) {
  return (
    <div className='card'>
      <h3>Orders</h3>
      <table width='100%'>
        <thead>
          <tr>
            <th align='left'>ID</th>
            <th align='left'>Customer</th>
            <th align='left'>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.customerName}</td>
              <td>{o.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
