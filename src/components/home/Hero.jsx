import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <section className="relative bg-[#FBF7F2] overflow-hidden">
      {/* Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-4">
        <form onSubmit={handleSearch} className="flex justify-center">
          <div className="relative w-full max-w-md">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for traditional poshak, jewelry, bangles..."
              className="w-full px-4 sm:px-6 py-3 rounded-full bg-white border border-[#C9A24D]/30 text-[#4A1D24] placeholder-[#7A5A4F] focus:outline-none focus:ring-2 focus:ring-[#C9A24D] focus:border-transparent shadow-md text-sm sm:text-base"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#C9A24D] hover:text-[#4A1D24] transition text-lg sm:text-xl"
            >
              🔍
            </button>
          </div>
        </form>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-20">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-center lg:text-left"
        >
          <span className="uppercase tracking-widest text-xs sm:text-sm text-[#C9A24D] font-medium block">
            Poshak & Parampara
          </span>

          <h1 className="mt-4 sm:mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight text-[#4A1D24]">
            The Royal <br className="hidden sm:block" /> Rajputi Elegance
          </h1>

          <p className="mt-4 sm:mt-6 text-[#7A5A4F] max-w-md leading-relaxed mx-auto lg:mx-0 text-sm sm:text-base">
            Discover authentic Rajputi poshak, traditional jewelry and royal
            bangles handcrafted with pride, heritage and timeless grace of
            Rajasthan.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center lg:justify-start">
            <Link
              to="/poshak"
              className="bg-[#C9A24D] text-white px-6 sm:px-8 py-3 rounded-full 
                         text-sm tracking-wide hover:bg-[#B08C3A] transition w-full sm:w-auto text-center"
            >
              Explore Poshak
            </Link>

            <Link
              to="/jewelry"
              className="border border-[#4A1D24] text-[#4A1D24] px-6 sm:px-8 py-3 
                         rounded-full text-sm tracking-wide 
                         hover:bg-[#4A1D24] hover:text-white transition w-full sm:w-auto text-center"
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
          className="relative flex justify-center mt-8 lg:mt-0"
        >
          {/* Gold Accent Circle */}
          <div className="absolute -top-6 -right-6 sm:-top-10 sm:-right-10 w-48 h-48 sm:w-72 sm:h-72 rounded-full 
                          bg-[#C9A24D]/20 blur-3xl" />

          <img
            src="https://yuvti.co.in/cdn/shop/files/ABS9204.jpg?v=1720093098&width=1365"
            alt="Rajputi Woman Poshak"
            className="relative z-10 w-80 h-96 sm:w-96 sm:h-[420px] lg:w-[420px] lg:h-[520px] object-cover 
                       rounded-[150px] sm:rounded-[200px] lg:rounded-[220px] shadow-2xl border-4 border-[#E7D6B5]"
          />
        </motion.div>

      </div>
    </section>
  );
}
