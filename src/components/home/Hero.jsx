import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative bg-[#FBF7F2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 items-center gap-20">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <span className="uppercase tracking-widest text-sm text-[#C9A24D] font-medium">
            Poshak Parampara
          </span>

          <h1 className="mt-5 font-serif text-5xl md:text-6xl leading-tight text-[#4A1D24]">
            The Royal <br /> Rajputi Elegance
          </h1>

          <p className="mt-6 text-[#7A5A4F] max-w-md leading-relaxed">
            Discover authentic Rajputi poshak, traditional jewelry and royal
            bangles handcrafted with pride, heritage and timeless grace of
            Rajasthan.
          </p>

          <div className="mt-10 flex gap-5">
            <Link
              to="/poshak"
              className="bg-[#C9A24D] text-white px-8 py-3 rounded-full 
                         text-sm tracking-wide hover:bg-[#B08C3A] transition"
            >
              Explore Poshak
            </Link>

            <Link
              to="/jewelry"
              className="border border-[#4A1D24] text-[#4A1D24] px-8 py-3 
                         rounded-full text-sm tracking-wide 
                         hover:bg-[#4A1D24] hover:text-white transition"
            >
              View Jewelry
            </Link>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center"
        >
          {/* Gold Accent Circle */}
          <div className="absolute -top-10 -right-10 w-72 h-72 rounded-full 
                          bg-[#C9A24D]/20 blur-3xl" />

          <img
            src="https://yuvti.co.in/cdn/shop/files/ABS9204.jpg?v=1720093098&width=1365"
            alt="Rajputi Woman Poshak"
            className="relative z-10 w-[420px] h-[520px] object-cover 
                       rounded-[220px] shadow-2xl border-4 border-[#E7D6B5]"
          />
        </motion.div>

      </div>
    </section>
  );
}
