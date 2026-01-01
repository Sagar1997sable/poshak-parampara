import { FaFacebookF, FaInstagram, FaPinterestP, FaWhatsapp } from "react-icons/fa";
import logo from "../../assets/logo.png";

export default function Footer() {
    return (
        <footer className="bg-[#FBF7F2] border-t border-[#E7D6B5] pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6 text-[#4A1D24]">

                {/* Top Grid */}
                <div className="grid md:grid-cols-4 gap-14 text-sm">

                    {/* Brand & Contact */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <div className="h-20 w-20 rounded-full overflow-hidden border-2 border-[#C9A24D] bg-white shadow-lg mb-5">
                            <img
                                src={logo}
                                alt="Poshak & Parampara"
                                className="h-full w-full object-cover"
                            />
                        </div>


                        <h3 className="font-serif text-xl mb-5">
                            Poshak & Parampara
                        </h3>

                        <p className="leading-7 text-[#7A5A4F]">
                            Preserving the elegance of Rajputana through authentic poshak,
                            jewelry and handcrafted heritage pieces.
                        </p>

                        <div className="mt-6 text-[#7A5A4F] leading-7">
                            <p>Jaipur, Rajasthan</p>
                            <p>India – 302026</p>
                            <p className="mt-3">
                                <strong>Phone:</strong> +91 82331 47783
                            </p>
                            <p>
                                <strong>Email:</strong> Poshakparampara@gmail.com
                            </p>
                        </div>
                    </div>

                    {/* Customer Policies */}
                    <div>
                        <h4 className="font-serif text-lg mb-5">
                            Customer Policies
                        </h4>

                        <ul className="space-y-3 text-[#7A5A4F]">
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">
                                Privacy Policy
                            </li>
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">
                                Refund Policy
                            </li>
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">
                                Shipping Policy
                            </li>
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">
                                Terms of Service
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-serif text-lg mb-5">
                            Quick Links
                        </h4>

                        <ul className="space-y-3 text-[#7A5A4F]">
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">Home</li>
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">About Us</li>
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">Contact Us</li>
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">Bank Details</li>
                            <li className="hover:text-[#C9A24D] cursor-pointer transition">Stitching Charges</li>
                        </ul>
                    </div>

                    {/* Popular Collection */}
                    <div>
                        <h4 className="font-serif text-lg mb-5">
                            Popular Collection
                        </h4>

                        <ul className="space-y-3 text-[#7A5A4F]">
                            <li>Rajputi Poshak</li>
                            <li>Traditional Jewelry</li>
                            <li>Royal Bangles</li>
                            <li>Lehenga Choli</li>
                            <li>Saree</li>
                            <li>Accessories</li>
                        </ul>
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
