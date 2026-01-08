import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const { user, setShowRegisterModal } = useUser();
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 5000 ? 0 : 299;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    if (!user) {
      setShowRegisterModal(true);
      return;
    }
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <section className="bg-[#FBF7F2] py-28 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="text-8xl mb-8">🛒</div>
          <h1 className="text-3xl font-serif text-[#4A1D24] mb-4">Your Cart is Empty</h1>
          <p className="text-[#7A5A4F] mb-8">
            Looks like you haven't added any items to your cart yet.
          </p>
          <Link
            to="/jewelry"
            className="inline-block bg-[#C9A24D] text-white px-8 py-3 rounded-full hover:bg-[#B08C3A] transition"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#FBF7F2] py-28">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-3xl font-serif text-[#4A1D24] mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4 lg:space-y-6">
            {cart.map(item => (
              <div key={item.id} className="bg-white rounded-2xl shadow-lg border border-[#E7D6B5] p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full sm:w-24 h-48 sm:h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-serif text-lg text-[#4A1D24] mb-2">{item.name}</h3>
                    <p className="text-[#C9A24D] font-semibold text-xl mb-4">
                      ₹{item.price.toLocaleString()}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                      <div className="flex items-center border border-gray-300 rounded-lg w-fit">
                        <button
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="px-3 py-2 hover:bg-gray-50"
                        >
                          -
                        </button>
                        <span className="px-4 py-2 border-x border-gray-300">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-2 hover:bg-gray-50"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 transition text-sm sm:text-base"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="text-left sm:text-right mt-4 sm:mt-0">
                    <p className="text-xl font-bold text-[#4A1D24]">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-[#E7D6B5] p-4 sm:p-6 lg:sticky lg:top-6">
              <h2 className="text-xl font-serif text-[#4A1D24] mb-4 sm:mb-6">Order Summary</h2>

              <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-[#7A5A4F]">Subtotal ({cart.length} items)</span>
                  <span className="font-semibold">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base">
                  <span className="text-[#7A5A4F]">Shipping</span>
                  <span className="font-semibold">
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                {subtotal < 5000 && (
                  <p className="text-xs text-[#7A5A4F]">
                    Add ₹{(5000 - subtotal).toLocaleString()} more for free shipping
                  </p>
                )}
                <hr className="border-[#E7D6B5]" />
                <div className="flex justify-between text-base sm:text-lg font-bold">
                  <span>Total</span>
                  <span className="text-[#C9A24D]">₹{total.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-[#C9A24D] text-white py-3 sm:py-4 rounded-full font-medium hover:bg-[#B08C3A] transition text-sm sm:text-base"
              >
                Proceed to Checkout
              </button>

              <div className="mt-4 text-center">
                <Link
                  to="/jewelry"
                  className="text-[#7A5A4F] hover:text-[#C9A24D] transition text-sm"
                >
                  Continue Shopping →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
