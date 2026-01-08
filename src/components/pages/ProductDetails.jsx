import { useParams, useNavigate } from "react-router-dom";
import { products } from "../../data/products";
import { useState } from "react";
import { useCart } from "../../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = products.find(p => String(p.id) === id);

  if (!product) {
    return (
      <section className="py-40 text-center">
        <h1 className="text-2xl">Product not found</h1>
        <p>Looking for product with ID: {id}</p>
        <p>Available products: {products.map(p => p.id).join(', ')}</p>
      </section>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  const handleBuyNow = () => {
    // For now, just add to cart and go to cart
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <div className="bg-[#FBF7F2] min-h-screen py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Breadcrumbs */}
        <nav className="text-sm text-gray-600 mb-8">
          <span className="hover:text-[#4A1D24] cursor-pointer" onClick={() => navigate('/')}>Home</span>
          <span className="mx-2">/</span>
          <span className="hover:text-[#4A1D24] cursor-pointer capitalize" onClick={() => navigate(`/${product.category}`)}>{product.category}</span>
          <span className="mx-2">/</span>
          <span className="text-[#4A1D24]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <img
              src={product.image}
              alt={product.name}
              className="w-full rounded-lg shadow-lg"
            />
          </div>

          <div className="space-y-4 sm:space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-[#4A1D24] mb-3 sm:mb-4">{product.name}</h1>
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <div className="flex text-yellow-400 text-sm sm:text-base">
                  {'★'.repeat(4)}{'☆'.repeat(1)}
                </div>
                <span className="text-xs sm:text-sm text-gray-600">(3 reviews)</span>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-[#C9A24D] mb-4 sm:mb-6">₹{product.price.toLocaleString()}</p>
            </div>

            {/* Quantity Selector */}
            <div>
              <h3 className="text-sm font-medium text-[#4A1D24] mb-2 sm:mb-3">Quantity</h3>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <div className="flex items-center border border-gray-300 rounded-lg w-fit">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 hover:bg-gray-50"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 border-x border-gray-300">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
                <span className="text-sm text-gray-600">
                  Total: ₹{(product.price * quantity).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 sm:space-y-4">
              <button
                onClick={handleAddToCart}
                className="w-full bg-[#C9A24D] text-white py-3 sm:py-4 rounded-lg font-medium hover:bg-[#B89542] transition text-sm sm:text-base"
              >
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="w-full bg-[#25D366] text-white py-3 sm:py-4 rounded-lg font-medium hover:bg-[#22C55E] transition text-sm sm:text-base"
              >
                Buy Now
              </button>
            </div>

            {/* Product Highlights */}
            <div className="bg-white p-4 sm:p-6 rounded-lg shadow-sm">
              <h3 className="font-medium text-[#4A1D24] mb-3 sm:mb-4">Product Highlights</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#C9A24D] rounded-full"></span>
                  Handcrafted with traditional techniques
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#C9A24D] rounded-full"></span>
                  Premium quality materials
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#C9A24D] rounded-full"></span>
                  Free shipping on orders above ₹5000
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#C9A24D] rounded-full"></span>
                  30-day return policy
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
