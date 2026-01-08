import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { products } from "../../data/products";

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => {
    if (query) {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
      );

      // Sort products
      const sorted = [...filtered].sort((a, b) => {
        if (sortBy === "price-low") return a.price - b.price;
        if (sortBy === "price-high") return b.price - a.price;
        if (sortBy === "name") return a.name.localeCompare(b.name);
        return 0;
      });

      setFilteredProducts(sorted);
    }
  }, [query, sortBy]);

  return (
    <section className="bg-[#FBF7F2] py-28 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-serif text-[#4A1D24] mb-4">
            Search Results for "{query}"
          </h1>
          <p className="text-[#7A5A4F]">
            Found {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
          </p>
        </div>

        {filteredProducts.length > 0 && (
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-4">
              <label htmlFor="sort" className="text-sm font-medium text-[#4A1D24]">
                Sort by:
              </label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9A24D] focus:border-transparent"
              >
                <option value="name">Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-serif text-[#4A1D24] mb-4">
              No products found
            </h2>
            <p className="text-[#7A5A4F] mb-8">
              Try searching with different keywords or browse our categories.
            </p>
            <Link
              to="/"
              className="inline-block bg-[#C9A24D] text-white px-8 py-3 rounded-full hover:bg-[#B08C3A] transition"
            >
              Back to Home
            </Link>
          </div>
        ) : (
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
                    <span className="text-xs uppercase tracking-wide text-[#7A5A4F] font-medium">
                      {product.category}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}