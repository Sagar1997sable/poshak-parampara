import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useOrders } from "../../context/OrderContext";
import { useUser } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const { user } = useUser();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: user?.mobileNumber || "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "cod"
  });
  const [errors, setErrors] = useState({});

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 5000 ? 0 : 299;
  const total = subtotal + shipping;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateStep = (stepNumber) => {
    const newErrors = {};

    if (stepNumber === 1) {
      if (!formData.name.trim()) newErrors.name = "Name is required";
      if (!formData.email.trim()) newErrors.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
      if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    } else if (stepNumber === 2) {
      if (!formData.address.trim()) newErrors.address = "Address is required";
      if (!formData.city.trim()) newErrors.city = "City is required";
      if (!formData.state.trim()) newErrors.state = "State is required";
      if (!formData.pincode.trim()) newErrors.pincode = "Pincode is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handlePlaceOrder = () => {
    if (!validateStep(2)) return;

    const order = {
      orderId: "ORD-" + Date.now(),
      customer: {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pincode}`
      },
      products: cart.map(item => ({
        productId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      })),
      paymentMethod: formData.paymentMethod,
      subtotal,
      shipping,
      total,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    placeOrder(order);
    clearCart();
    navigate('/dashboard');
  };

  return (
    <section className="bg-[#FBF7F2] py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-serif text-[#4A1D24] mb-4">Checkout</h1>
          <div className="flex items-center space-x-4">
            <div className={`flex items-center ${step >= 1 ? 'text-[#C9A24D]' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 1 ? 'border-[#C9A24D] bg-[#C9A24D]' : 'border-gray-400'} text-white text-sm font-bold`}>
                1
              </div>
              <span className="ml-2">Contact</span>
            </div>
            <div className={`w-16 h-px ${step >= 2 ? 'bg-[#C9A24D]' : 'bg-gray-400'}`} />
            <div className={`flex items-center ${step >= 2 ? 'text-[#C9A24D]' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 2 ? 'border-[#C9A24D] bg-[#C9A24D]' : 'border-gray-400'} text-white text-sm font-bold`}>
                2
              </div>
              <span className="ml-2">Address</span>
            </div>
            <div className={`w-16 h-px ${step >= 3 ? 'bg-[#C9A24D]' : 'bg-gray-400'}`} />
            <div className={`flex items-center ${step >= 3 ? 'text-[#C9A24D]' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 3 ? 'border-[#C9A24D] bg-[#C9A24D]' : 'border-gray-400'} text-white text-sm font-bold`}>
                3
              </div>
              <span className="ml-2">Payment</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="bg-white rounded-2xl shadow-lg border border-[#E7D6B5] p-8">
                <h2 className="text-2xl font-serif text-[#4A1D24] mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-[#4A1D24] mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9A24D] focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#4A1D24] mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9A24D] focus:border-transparent"
                      placeholder="Enter your email"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#4A1D24] mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9A24D] focus:border-transparent"
                      placeholder="Enter your phone number"
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white rounded-2xl shadow-lg border border-[#E7D6B5] p-8">
                <h2 className="text-2xl font-serif text-[#4A1D24] mb-6">Shipping Address</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-[#4A1D24] mb-2">Address</label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows="3"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9A24D] focus:border-transparent"
                      placeholder="Enter your full address"
                    />
                    {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#4A1D24] mb-2">City</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9A24D] focus:border-transparent"
                        placeholder="City"
                      />
                      {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#4A1D24] mb-2">State</label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9A24D] focus:border-transparent"
                        placeholder="State"
                      />
                      {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#4A1D24] mb-2">Pincode</label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9A24D] focus:border-transparent"
                      placeholder="Pincode"
                    />
                    {errors.pincode && <p className="text-red-500 text-sm mt-1">{errors.pincode}</p>}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white rounded-2xl shadow-lg border border-[#E7D6B5] p-8">
                <h2 className="text-2xl font-serif text-[#4A1D24] mb-6">Payment Method</h2>
                <div className="space-y-4">
                  <div className="border border-gray-300 rounded-lg p-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={formData.paymentMethod === "cod"}
                        onChange={handleInputChange}
                        className="mr-3"
                      />
                      <div>
                        <div className="font-medium text-[#4A1D24]">Cash on Delivery</div>
                        <div className="text-sm text-[#7A5A4F]">Pay when you receive your order</div>
                      </div>
                    </label>
                  </div>
                  <div className="border border-gray-300 rounded-lg p-4 opacity-50">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="online"
                        checked={formData.paymentMethod === "online"}
                        onChange={handleInputChange}
                        disabled
                        className="mr-3"
                      />
                      <div>
                        <div className="font-medium text-[#4A1D24]">Online Payment</div>
                        <div className="text-sm text-[#7A5A4F]">Coming soon</div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8">
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="px-8 py-3 border border-gray-300 rounded-full text-[#4A1D24] hover:bg-gray-50 transition"
                >
                  Back
                </button>
              )}
              {step < 3 ? (
                <button
                  onClick={handleNext}
                  className="ml-auto px-8 py-3 bg-[#C9A24D] text-white rounded-full hover:bg-[#B08C3A] transition"
                >
                  Continue
                </button>
              ) : (
                <button
                  onClick={handlePlaceOrder}
                  className="ml-auto px-8 py-3 bg-[#C9A24D] text-white rounded-full hover:bg-[#B08C3A] transition"
                >
                  Place Order
                </button>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-[#E7D6B5] p-6 sticky top-6">
              <h2 className="text-xl font-serif text-[#4A1D24] mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-[#4A1D24] text-sm">{item.name}</h4>
                      <p className="text-[#7A5A4F] text-sm">Qty: {item.quantity}</p>
                      <p className="text-[#C9A24D] font-semibold">₹{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              <hr className="border-[#E7D6B5] mb-4" />

              <div className="space-y-2 mb-6">
                <div className="flex justify-between">
                  <span className="text-[#7A5A4F]">Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A5A4F]">Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
                <hr className="border-[#E7D6B5]" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-[#C9A24D]">₹{total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
