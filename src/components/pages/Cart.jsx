import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart } = useCart();

  return (
    <section className="py-28 max-w-6xl mx-auto px-6">
      <h1 className="text-3xl font-serif mb-10">Your Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cart.map(item => (
          <div key={item.id} className="flex justify-between mb-6 border-b pb-4">
            <div>
              <h4>{item.name}</h4>
              <p>Qty: {item.quantity}</p>
            </div>
            <div>
              <p>₹{item.price * item.quantity}</p>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}

      {cart.length > 0 && (
        <Link
          to="/checkout"
          className="inline-block mt-10 bg-[#C9A24D] text-white px-8 py-3 rounded-full"
        >
          Proceed to Checkout
        </Link>
      )}
    </section>
  );
}
