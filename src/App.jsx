import { Routes, Route } from "react-router-dom";

/* ===== Layout ===== */
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

/* ===== Pages ===== */
import Home from "./components/pages/Home";
import Jewelry from "./components/pages/Jewelry";
import Bangles from "./components/pages/Bangles";
import Poshak from "./components/pages/Poshak";
import Contact from "./components/pages/Contact";
import Cart from "./components/pages/Cart";
import Checkout from "./components/pages/Checkout";
import ProductDetails from "./components/pages/ProductDetails";
import CustomerDashboard from "./components/pages/CustomerDashboard";
import AdminDashboard from "./components/pages/AdminDashboard";
import Search from "./components/pages/Search";
import Login from "./components/pages/Login";
import Register from "./components/pages/Register";

/* ===== Contexts ===== */
import { CartProvider } from "./context/CartContext";
import { OrderProvider } from "./context/OrderContext";
import { UserProvider } from "./context/UserContext";
import { AuthProvider } from "./context/AuthContext";

/* ===== Common ===== */
import WhatsAppButton from "./components/common/WhatsAppButton";
import RegisterModal from "./components/ui/RegisterModal";

export default function App() {
  return (
    <UserProvider>
      <AuthProvider>
        <OrderProvider>
          <CartProvider>
            <Navbar />

            <Routes>
              {/* Home */}
              <Route path="/" element={<Home />} />

              {/* Category Pages */}
              <Route path="/jewelry" element={<Jewelry />} />
              <Route path="/bangles" element={<Bangles />} />
              <Route path="/poshak" element={<Poshak />} />

              {/* Search */}
              <Route path="/search" element={<Search />} />

              {/* Product Details */}
              <Route path="/product/:id" element={<ProductDetails />} />

              {/* Cart & Contact */}
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/contact" element={<Contact />} />

              {/* Authentication */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Dashboards */}
              <Route path="/dashboard" element={<CustomerDashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>

            {/* Floating WhatsApp */}
            <WhatsAppButton />

            <RegisterModal />

            <Footer />
          </CartProvider>
        </OrderProvider>
      </AuthProvider>
    </UserProvider>
  );
}
