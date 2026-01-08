import { motion } from "framer-motion";

const categories = [
  {
    title: "Rajputi Poshak",
    desc: "Traditional attire inspired by royal Rajputana heritage",
    image:
      "https://www.ranas.com/cdn/shop/files/1_7d82f03c-adad-4a4e-89d2-47a55e5d20bd.jpg?v=1704444935&width=360",
  },
  {
    title: "Traditional Jewelry",
    desc: "Handcrafted jewelry with timeless royal elegance",
    image:
      "https://saundaryamfashions.com/cdn/shop/files/7_580a421d-9e28-43b6-8dd4-2f8fe9e47563.jpg?v=1721123670",
  },
  {
    title: "Royal Bangles",
    desc: "Premium bangles worn by queens of Rajasthan",
    image:
      "https://i.etsystatic.com/16828681/r/il/e493aa/6290345724/il_fullxfull.6290345724_rthl.jpg",
  },
];

export default function Categories() {
  return (
    <section className="bg-[#FBF7F2] py-16 sm:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#4A1D24]">
            Our Royal Collections
          </h2>
          <p className="mt-3 sm:mt-4 text-[#7A5A4F] max-w-xl mx-auto text-sm sm:text-base px-4">
            Explore authentic Rajputi craftsmanship, designed for timeless
            elegance and royal grace.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -12 }}
              transition={{ duration: 0.4 }}
              className="group relative rounded-2xl sm:rounded-3xl overflow-hidden 
                         bg-white shadow-xl border border-[#E7D6B5]"
            >
              {/* Image */}
              <img
                src={cat.image}
                alt={cat.title}
                className="h-[420px] w-full object-cover 
                           transition-transform duration-700 
                           group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t 
                              from-[#2B0F14]/75 via-[#2B0F14]/25 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-10 left-6 right-6 text-center">
                <h3 className="text-2xl font-serif text-[#FFF7E1]">
                  {cat.title}
                </h3>

                <p className="mt-2 text-sm text-[#F3E6C8]">
                  {cat.desc}
                </p>

                <div className="mt-6 opacity-0 group-hover:opacity-100 transition">
                  <span
                    className="inline-block bg-[#C9A24D] text-[#4A1D24]
                               px-7 py-2.5 text-sm rounded-full 
                               hover:bg-[#B08C3A] transition"
                  >
                    Explore Collection
                  </span>
                </div>
              </div>

              {/* Gold Accent */}
              <span className="absolute inset-0 rounded-3xl ring-1 ring-[#C9A24D]/40 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
