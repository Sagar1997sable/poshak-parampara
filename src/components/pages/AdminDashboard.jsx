import { useOrders } from "../../context/OrderContext";

export default function AdminDashboard() {
  const { orders } = useOrders();

  return (
    <section className="py-20 max-w-7xl mx-auto px-6">
      <h1 className="text-3xl font-serif mb-10">Admin Dashboard</h1>

      {orders.map(order => (
        <div
          key={order.orderId}
          className="mb-8 border p-6 rounded-xl bg-[#FBF7F2]"
        >
          <div className="flex justify-between">
            <p><strong>Order:</strong> {order.orderId}</p>
            <span className="text-sm">{order.status}</span>
          </div>

          <p className="mt-2">Total: ₹{order.totalAmount}</p>

          <div className="mt-4">
            <h4 className="font-medium mb-2">Products</h4>
            {order.products.map(p => (
              <p key={p.productId}>
                {p.productId} – {p.name} × {p.quantity}
              </p>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
