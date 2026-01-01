import { useOrders } from "../../context/OrderContext";

export default function CustomerDashboard() {
  const { orders } = useOrders();

  return (
    <section className="py-20 max-w-6xl mx-auto px-6">
      <h1 className="text-3xl font-serif mb-10">My Orders</h1>

      {orders.length === 0 && <p>No orders yet.</p>}

      {orders.map(order => (
        <div
          key={order.orderId}
          className="mb-6 p-6 border rounded-xl bg-white"
        >
          <p className="font-medium">Order ID: {order.orderId}</p>
          <p>Status: {order.status}</p>
          <p>Total: ₹{order.totalAmount}</p>

          <ul className="mt-3 text-sm">
            {order.products.map(p => (
              <li key={p.productId}>
                {p.name} × {p.quantity}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
