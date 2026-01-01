import { motion } from "framer-motion";

export default function CraftsMen() {
  return (
    <section className="bg-[#F8F1E7] py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* Image */}
        <motion.img
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          src="https://aditijain.com/wp-content/uploads/2019/04/aditijain.com_Danka_IMG_3796-2-683x1024.jpg"
          alt="Rajputi Craftsmen"
          className="rounded-3xl shadow-xl object-cover w-full h-[420px]"
        />

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif text-[#4A1D24] leading-tight">
            Crafted by <br /> Skilled Rajputi Artisans
          </h2>

          <p className="mt-6 text-[#7A5A4F] leading-relaxed">
            Every Poshak, every piece of Jewelry and every Bangle is created
            by master artisans of Rajasthan, preserving centuries-old
            Rajputana craftsmanship with royal detailing and cultural pride.
          </p>

          <p className="mt-4 text-[#7A5A4F] leading-relaxed">
            Our craftsmen bring tradition to life using hand embroidery,
            premium fabrics, and authentic designs inspired by royal heritage.
          </p>

          <button className="mt-8 inline-block bg-[#C9A24D] text-white px-8 py-3 rounded-full text-sm tracking-wide hover:bg-[#B08C3A] transition">
            Explore Our Craft
          </button>
        </motion.div>
      </div>
    </section>
  );
}
