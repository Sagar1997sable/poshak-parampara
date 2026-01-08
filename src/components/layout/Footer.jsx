import { FaFacebookF, FaInstagram, FaPinterestP, FaWhatsapp } from "react-icons/fa";
import logo from "../../assets/logo.png";

export default function Footer() {
    return (
        <footer className="bg-[#FBF7F2] border-t border-[#E7D6B5] pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6 text-[#4A1D24]">

                {/* Top Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-14 text-sm">

                    {/* Brand & Contact */}
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left col-span-1 sm:col-span-2 lg:col-span-1">
                        <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-full overflow-hidden border-2 border-[#C9A24D] bg-white shadow-lg mb-4 sm:mb-5">
                            <img
                                src={logo}
                                alt="Poshak & Parampara"
                                className="h-full w-full object-cover"
                            />
                        </div>

                        <h3 className="font-serif text-lg sm:text-xl mb-4 sm:mb-5">
                            Poshak & Parampara
                        </h3>

                        <p className="leading-6 sm:leading-7 text-[#7A5A4F] text-sm sm:text-base mb-4 sm:mb-0">
                            Preserving the elegance of Rajputana through authentic poshak,
                            jewelry and handcrafted heritage pieces.
                        </p>

                        <div className="mt-4 sm:mt-6 text-[#7A5A4F] leading-6 sm:leading-7 text-sm">
                            <p>Jaipur, Rajasthan</p>
                            <p>India – 302026</p>
                            <p className="mt-2 sm:mt-3 font-medium">
                                <strong>Phone:</strong> +91 82331 47783
                            </p>
                            <p className="font-medium">
                                <strong>Email:</strong> Poshakparampara@gmail.com
                            </p>
                        </div>
                    </div>

                    {/* Customer Policies */}
                    <div className="text-center sm:text-left">
                        <h4 className="font-serif text-base sm:text-lg mb-4 sm:mb-5">
                            Customer Policies
                        </h4>

                        <ul className="space-y-2 sm:space-y-3 text-[#7A5A4F] text-sm sm:text-base">
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">Privacy Policy</li>
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">Refund Policy</li>
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">Shipping Policy</li>
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">Terms of Service</li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div className="text-center sm:text-left">
                        <h4 className="font-serif text-base sm:text-lg mb-4 sm:mb-5">
                            Quick Links
                        </h4>

                        <ul className="space-y-2 sm:space-y-3 text-[#7A5A4F] text-sm sm:text-base">
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">Home</li>
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">About Us</li>
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">Contact Us</li>
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">Bank Details</li>
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">Stitching Charges</li>
                        </ul>
                    </div>

                    {/* Popular Collection */}
                    <div className="text-center sm:text-left">
                        <h4 className="font-serif text-base sm:text-lg mb-4 sm:mb-5">
                            Popular Collection
                        </h4>

                        <ul className="space-y-2 sm:space-y-3 text-[#7A5A4F] text-sm sm:text-base">
                            <li>Rajputi Poshak</li>
                            <li>Traditional Jewelry</li>
                            <li>Royal Bangles</li>
                            <li>Lehenga Choli</li>
                            <li>Saree</li>
                            <li>Accessories</li>
                        </ul>
                    </div>

                </div>

                {/* Newsletter Signup */}
                <div className="bg-[#4A1D24] rounded-2xl p-8 mt-16 text-center text-white">
                    <h3 className="font-serif text-2xl mb-4">Stay Connected</h3>
                    <p className="text-[#E7D6B5] mb-6 max-w-md mx-auto">
                        Subscribe to our newsletter for exclusive offers, new arrivals, and insights into Rajputi heritage.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-4 py-3 rounded-full text-[#4A1D24] focus:outline-none focus:ring-2 focus:ring-[#C9A24D]"
                        />
                        <button className="bg-[#C9A24D] text-white px-8 py-3 rounded-full hover:bg-[#B08C3A] transition whitespace-nowrap">
                            Subscribe
                        </button>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-[#E7D6B5] mt-16 pt-8">

                    {/* Social Icons */}
                    <div className="flex justify-center gap-6 text-lg text-[#7A5A4F]">
                        <a className="hover:text-[#C9A24D] transition" href="#">
                            <FaFacebookF />
                        </a>
                        <a
                            className="hover:text-[#C9A24D] transition"
                            href="https://www.instagram.com/poshakandparampara/?igsh=MXhvcjRraTYybTd4eA=="
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FaInstagram />
                        </a>
                        <a className="hover:text-[#C9A24D] transition" href="#">
                            <FaPinterestP />
                        </a>
                        <a className="hover:text-[#C9A24D] transition" href="#">
                            <FaWhatsapp />
                        </a>
                    </div>

                    {/* Copyright */}
                    <p className="text-center text-xs text-[#8B6F63] mt-6">
                        © {new Date().getFullYear()} Poshak Parampara. Crafted with pride in Rajasthan.
                    </p>

                </div>
            </div>
        </footer>
    );
}
