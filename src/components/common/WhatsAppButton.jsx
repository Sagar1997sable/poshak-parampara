import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/918233147783"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 120 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="relative">
        {/* Pulse Ring */}
        <span className="absolute inset-0 rounded-full bg-green-500 opacity-30 animate-ping" />

        {/* Button */}
        <div className="h-14 w-14 bg-green-500 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition">
          <FaWhatsapp className="text-white text-3xl" />
        </div>
      </div>
    </motion.a>
  );
}
