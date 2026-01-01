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
import ProductDetails from "./components/pages/ProductDetails";
import CustomerDashboard from "./components/pages/CustomerDashboard";
import AdminDashboard from "./components/pages/AdminDashboard";

/* ===== Contexts ===== */
import { CartProvider } from "./context/CartContext";
import { OrderProvider } from "./context/OrderContext";

/* ===== Common ===== */
import WhatsAppButton from "./components/common/WhatsAppButton";

export default function App() {
  return (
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

          {/* Product Details */}
          <Route path="/product/:id" element={<ProductDetails />} />

          {/* Cart & Contact */}
          <Route path="/cart" element={<Cart />} />
          <Route path="/contact" element={<Contact />} />

          {/* Dashboards */}
          <Route path="/dashboard" element={<CustomerDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>

        {/* Floating WhatsApp */}
        <WhatsAppButton />

        <Footer />
      </CartProvider>
    </OrderProvider>
  );
}
