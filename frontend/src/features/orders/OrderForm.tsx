import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Phone", price: 699 },
  { id: 3, name: "Headphones", price: 199 },
  { id: 4, name: "Tablet", price: 499 },
] as const;

export function OrderForm({
  createOrder,
  onCreated,
}: Readonly<{
  createOrder: (input: {
    customerName: string;
    productId: 1 | 2 | 3 | 4;
  }) => Promise<any>;
  onCreated?: () => void;
}>) {
  const [customerName, setCustomerName] = useState("");
  const [productId, setProductId] = useState<number>(1);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await createOrder({
        customerName,
        productId: productId as 1 | 2 | 3 | 4,
      });
      onCreated?.();
      setCustomerName("");
      setProductId(1);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className='card' onSubmit={submit}>
      <h3>New Order</h3>
      <div className='row'>
        <label>Customer Name</label>
        <input
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          required
        />
      </div>
      <div className='row'>
        <label>Product</label>
        <select
          value={productId}
          onChange={(e) => setProductId(Number(e.target.value))}
        >
          {PRODUCTS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} (${p.price})
            </option>
          ))}
        </select>
      </div>
      <button type='submit' disabled={loading}>
        {loading ? "Submitting…" : "Submit Order"}
      </button>
    </form>
  );
}
