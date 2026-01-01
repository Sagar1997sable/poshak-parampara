import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../../assets/logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Jewelry", path: "/jewelry" },
    { name: "Bangles", path: "/bangles" },
    { name: "Poshak", path: "/poshak" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* ================= Desktop Navbar ================= */}
      <header className="sticky top-0 z-50 bg-[#1f1a17]/95 backdrop-blur border-b border-[#C9A24D]/40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-[#C9A24D] bg-white shadow-md hover:scale-105 transition-transform duration-300">
              <img
                src={logo}
                alt="Poshak Parampara"
                className="h-full w-full object-cover"
              />
            </div>

            <span className="hidden sm:block text-2xl font-serif tracking-wide text-[#C9A24D] whitespace-nowrap">
              Poshak & Parampara
            </span>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-10 text-sm font-medium">
            {links.map((l) => (
              <NavLink
                key={l.name}
                to={l.path}
                className={({ isActive }) =>
                  `relative px-1 pb-1 tracking-wider transition-all duration-300
                  ${
                    isActive
                      ? "text-[#C9A24D]"
                      : "text-[#FBF7F2] hover:text-[#C9A24D]"
                  }
                  after:content-[''] after:absolute after:left-0 after:-bottom-1
                  after:h-[2px] after:w-full after:bg-[#C9A24D]
                  after:origin-left after:scale-x-0 after:transition-transform after:duration-300
                  hover:after:scale-x-100
                  ${isActive ? "after:scale-x-100" : ""}`
                }
              >
                {l.name}
              </NavLink>
            ))}

            {/* Cart */}
            <NavLink
              to="/cart"
              className="text-xl text-[#FBF7F2] hover:text-[#C9A24D] transition"
            >
              🛒
            </NavLink>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden text-2xl text-[#C9A24D]"
          >
            ☰
          </button>
        </div>
      </header>

      {/* ================= Mobile Menu ================= */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-50 bg-[#1f1a17] text-[#FBF7F2]"
          >
            {/* Mobile Header */}
            <div className="p-6 flex items-center justify-between border-b border-[#C9A24D]/40">
              <div className="flex items-center gap-3 flex-shrink-0">
                <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-[#C9A24D] bg-white shadow flex-shrink-0">
                  <img
                    src={logo}
                    alt="Poshak Parampara"
                    className="h-full w-full object-cover"
                  />
                </div>

                <span className="font-serif text-lg tracking-wide text-[#C9A24D] whitespace-nowrap">
                  Poshak & Parampara
                </span>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="text-2xl text-[#C9A24D]"
              >
                ✕
              </button>
            </div>

            {/* Mobile Links */}
            <nav className="p-10 space-y-8 text-lg">
              {links.map((l) => (
                <NavLink
                  key={l.name}
                  to={l.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block tracking-wide transition
                    ${
                      isActive
                        ? "text-[#C9A24D]"
                        : "text-[#FBF7F2] hover:text-[#C9A24D]"
                    }`
                  }
                >
                  {l.name}
                </NavLink>
              ))}

              <NavLink
                to="/cart"
                onClick={() => setOpen(false)}
                className="block pt-6 text-lg text-[#C9A24D]"
              >
                🛒 View Cart
              </NavLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
