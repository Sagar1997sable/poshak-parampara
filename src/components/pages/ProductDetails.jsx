import { useParams, useNavigate } from "react-router-dom";
import { products } from "../../data/products";
import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useOrders } from "../../context/OrderContext";
import { openWhatsApp } from "../../utils/whatsapp";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(p => String(p.id) === id);
  const [qty, setQty] = useState(1);

  const { addToCart } = useCart();
  const { placeOrder } = useOrders();

  if (!product) {
    return (
      <section className="py-40 text-center">
        <p className="text-xl">Product not found</p>
      </section>
    );
  }

  const totalPrice = product.price * qty;

  /* ================= BUY NOW ================= */
  const handleBuyNow = () => {
    const order = {
      orderId: "ORD-" + Date.now(),
      products: [
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: qty,
        },
      ],
      totalAmount: totalPrice,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    // Save order for dashboard
    placeOrder(order);

    // WhatsApp message
    const message = `
🛍️ *New Order – Poshak Parampara*

📦 Product ID: ${product.id}
📦 Product: ${product.name}
🔢 Quantity: ${qty}
💰 Price: ₹${totalPrice}

👤 Customer Details:
Name:
Address:
City:
Pincode:

Please confirm availability.
    `;

    openWhatsApp(message);
  };

  /* ================= ADD TO CART ================= */
  const handleAddToCart = () => {
    addToCart(product, qty);
    navigate("/cart");
  };

  return (
    <section className="py-28 bg-[#FBF7F2]">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">

        {/* Image */}
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="rounded-3xl shadow-xl w-full"
          />
          <span className="absolute top-4 left-4 bg-[#4A1D24] text-white text-xs px-4 py-1 rounded-full">
            ID: {product.id}
          </span>
        </div>

        {/* Details */}
        <div>
          <h1 className="text-4xl font-serif text-[#4A1D24] mb-4">
            {product.name}
          </h1>

          <p className="text-[#7A5A4F] mb-6 leading-relaxed">
            {product.description}
          </p>

          <p className="text-3xl text-[#C9A24D] font-semibold mb-8">
            ₹{product.price}
          </p>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-10">
            <span className="text-sm text-[#4A1D24]">Quantity</span>
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
              className="w-20 border border-[#E7D6B5] rounded-lg px-3 py-2 focus:outline-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-6">
            <button
              onClick={handleBuyNow}
              className="bg-[#25D366] text-white px-10 py-3 rounded-full
                         hover:opacity-90 transition font-medium"
            >
              Buy Now on WhatsApp
            </button>

            <button
              onClick={handleAddToCart}
              className="border border-[#C9A24D] px-10 py-3 rounded-full
                         hover:bg-[#C9A24D] hover:text-white transition"
            >
              Add to Cart
            </button>
          </div>

          {/* Total */}
          <p className="mt-8 text-sm text-[#7A5A4F]">
            Total Amount: <strong>₹{totalPrice}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
