import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Pooja Rathore",
    place: "Jaipur",
    msg: "The Rajputi poshak quality is absolutely royal. Perfect fitting and premium fabric. Highly recommended!",
  },
  {
    name: "Kavita Singh",
    place: "Udaipur",
    msg: "Jewelry looks exactly like traditional Rajasthani heritage pieces. Loved the detailing and finish.",
  },
  {
    name: "Neha Chauhan",
    place: "Jodhpur",
    msg: "Fast delivery and beautiful craftsmanship. Truly reflects Rajputana elegance.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  // Auto slide every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-[#FBF7F2] py-16 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#4A1D24]">
          Customer Testimonials
        </h2>
        <p className="mt-3 sm:mt-4 text-[#7A5A4F] max-w-xl mx-auto text-sm sm:text-base px-4">
          Words from our customers who celebrate Rajputi tradition with us
        </p>

        {/* Slider */}
        <div className="relative mt-12 sm:mt-16 min-h-[200px] sm:min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 lg:p-10 border border-[#E7D6B5] mx-4 sm:mx-0"
            >
              <p className="text-[#5A3E36] text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
                "{testimonials[index].msg}"
              </p>

              <div className="border-t border-[#E7D6B5] pt-4 sm:pt-5">
                <h4 className="font-serif text-lg sm:text-xl text-[#4A1D24]">
                  {testimonials[index].name}
                </h4>
                <span className="text-sm text-[#9B7A6A]">
                  {testimonials[index].place}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-6 sm:mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2.5 w-2.5 rounded-full transition ${
                index === i
                  ? "bg-[#C9A24D]"
                  : "bg-[#E0CBB3]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
