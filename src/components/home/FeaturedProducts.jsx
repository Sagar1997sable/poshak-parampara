import { motion } from "framer-motion";
import { products } from "../../data/products";

export default function FeaturedProduct() {
  return (
    <section className="bg-[#FBF7F2] py-28">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif text-[#4A1D24]">
            Featured Collection
          </h2>
          <p className="mt-4 text-[#7A5A4F] max-w-xl mx-auto">
            Handpicked royal creations that define the elegance of Rajputi
            tradition and craftsmanship.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {products.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.35 }}
              className="group bg-white rounded-3xl shadow-lg 
                         border border-[#E7D6B5] overflow-hidden"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-[280px] w-full object-cover 
                             transition-transform duration-700 
                             group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/10 
                                opacity-0 group-hover:opacity-100 transition" />
              </div>

              {/* Content */}
              <div className="p-5 text-center">
                <h4 className="font-serif text-lg text-[#4A1D24]">
                  {product.name}
                </h4>

                <p className="mt-2 text-[#C9A24D] font-semibold">
                  {product.price}
                </p>

                <button
                  className="mt-4 w-full border border-[#4A1D24] 
                             text-[#4A1D24] py-2 rounded-full text-sm
                             hover:bg-[#4A1D24] hover:text-white transition"
                >
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
