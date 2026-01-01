import { products } from "../../data/products";
import { Link } from "react-router-dom";

export default function Jewelry() {
  return (
    <section className="bg-[#FBF7F2] py-28">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-serif text-[#4A1D24] mb-12">
          Traditional Jewelry
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {products.map(p => (
            <Link
              key={p.id}
              to={`/product/${p.id}`}
              className="bg-white rounded-3xl shadow-lg border border-[#E7D6B5] hover:scale-105 transition"
            >
              <img
                src={p.image}
                className="h-[260px] w-full object-cover rounded-t-3xl"
              />
              <div className="p-5 text-center">
                <h4 className="font-serif text-[#4A1D24]">{p.name}</h4>
                <p className="text-[#C9A24D] font-semibold mt-2">
                  ₹{p.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
