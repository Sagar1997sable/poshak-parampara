import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../../context/CartContext";
import { useUser } from "../../context/UserContext";
import logo from "../../assets/logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { cart } = useCart();
  const { user, logout } = useUser();

  // Debug: log cart changes
  console.log('Cart in Navbar:', cart);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  console.log('Cart count:', cartCount);

  const links = [
    { name: "Home", path: "/" },
    { name: "Jewelry", path: "/jewelry" },
    { name: "Bangles", path: "/bangles" },
    { name: "Poshak", path: "/poshak" },
    { name: "Contact", path: "/contact" },
  ];

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate("/");
  };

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
              className="text-xl text-[#FBF7F2] hover:text-[#C9A24D] transition relative"
            >
              🛒
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#C9A24D] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center min-w-[20px]">
                  {cartCount}
                </span>
              )}
            </NavLink>

            {/* User Menu */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 text-[#FBF7F2] hover:text-[#C9A24D] transition"
                >
                  <span className="text-sm">{user.name}</span>
                  <span className="text-xs">▼</span>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    <Link
                      to="/dashboard"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      My Dashboard
                    </Link>
                    {user.role === 'admin' && (
                      <Link
                        to="/admin"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        Admin Panel
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  to="/login"
                  className="text-[#FBF7F2] hover:text-[#C9A24D] transition text-sm font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-[#C9A24D] text-white px-4 py-2 rounded-md hover:bg-[#B89542] transition text-sm font-medium"
                >
                  Sign Up
                </Link>
              </div>
            )}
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

              {/* Mobile Auth Links */}
              <div className="pt-6 border-t border-[#C9A24D]/40 space-y-4">
                {user ? (
                  <>
                    <div className="text-[#C9A24D] font-medium">Welcome, {user.name}</div>
                    <Link
                      to="/dashboard"
                      onClick={() => setOpen(false)}
                      className="block text-[#FBF7F2] hover:text-[#C9A24D] transition"
                    >
                      My Dashboard
                    </Link>
                    {user.role === 'admin' && (
                      <Link
                        to="/admin"
                        onClick={() => setOpen(false)}
                        className="block text-[#FBF7F2] hover:text-[#C9A24D] transition"
                      >
                        Admin Panel
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        handleLogout();
                        setOpen(false);
                      }}
                      className="block text-[#FBF7F2] hover:text-[#C9A24D] transition text-left"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setOpen(false)}
                      className="block text-[#FBF7F2] hover:text-[#C9A24D] transition"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setOpen(false)}
                      className="block bg-[#C9A24D] text-white px-4 py-2 rounded-md hover:bg-[#B89542] transition text-center"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
