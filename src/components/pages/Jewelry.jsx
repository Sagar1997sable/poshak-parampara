import { useState, useEffect } from "react";
import { products } from "../../data/products";
import { Link } from "react-router-dom";

export default function Jewelry() {
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [sortBy, setSortBy] = useState("name");
  const [priceRange, setPriceRange] = useState("all");

  useEffect(() => {
    let filtered = products.filter(p => p.category === "jewelry");

    // Apply price filter
    if (priceRange !== "all") {
      const [min, max] = priceRange.split("-").map(Number);
      filtered = filtered.filter(p => p.price >= min && (max ? p.price <= max : true));
    }

    // Sort products
    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return 0;
    });

    setFilteredProducts(sorted);
  }, [sortBy, priceRange]);

  return (
    <section className="bg-[#FBF7F2] py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif text-[#4A1D24] mb-4">
            Traditional Jewelry Collection
          </h1>
          <p className="text-[#7A5A4F] max-w-2xl mx-auto">
            Discover our exquisite collection of handcrafted jewelry, inspired by the royal heritage of Rajputana.
            Each piece tells a story of tradition, craftsmanship, and timeless elegance.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <div className="flex items-center gap-4">
            <label htmlFor="sort" className="text-sm font-medium text-[#4A1D24]">
              Sort by:
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9A24D] focus:border-transparent"
            >
              <option value="name">Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          <div className="flex items-center gap-4">
            <label htmlFor="price" className="text-sm font-medium text-[#4A1D24]">
              Price Range:
            </label>
            <select
              id="price"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9A24D] focus:border-transparent"
            >
              <option value="all">All Prices</option>
              <option value="0-10000">Under ₹10,000</option>
              <option value="10000-25000">₹10,000 - ₹25,000</option>
              <option value="25000">Above ₹25,000</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="bg-white rounded-2xl shadow-lg border border-[#E7D6B5] hover:shadow-xl hover:scale-105 transition-all duration-300 group overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300" />
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition">
                    ❤️
                  </button>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg text-[#4A1D24] mb-2 line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-[#7A5A4F] text-sm mb-3 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#C9A24D]">
                    ₹{product.price.toLocaleString()}
                  </span>
                  <div className="flex items-center text-yellow-400">
                    {'★'.repeat(4)}{'☆'.repeat(1)}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">💎</div>
            <h2 className="text-2xl font-serif text-[#4A1D24] mb-4">
              No jewelry found
            </h2>
            <p className="text-[#7A5A4F]">
              Try adjusting your filters or check back later for new arrivals.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
