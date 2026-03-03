import { Mail, MapPin, Phone } from "lucide-react"
import { motion } from "framer-motion"
import React from "react"
const Footer = () => {
    return (
        <>
            {/* 🔥 Top Feature Strip */}
            <section className="bg-[#f5f6fa] py-14">
                <div className="container-custom section-padding grid md:grid-cols-4 gap-8 text-center">

                    <div>
                        <motion.div
                            whileHover={{ scale: 1.2, rotate: 10 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4"
                        >
                            🚚
                        </motion.div>
                        <h4 className="font-semibold">Free Shipping</h4>
                        <p className="text-gray-500 text-sm">On orders over $50</p>
                    </div>

                    <div>
                        <motion.div
                            whileHover={{ scale: 1.2, rotate: 10 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4"
                        >
                            🔒
                        </motion.div>
                        <h4 className="font-semibold">Secure Payment</h4>
                        <p className="text-gray-500 text-sm">100% secure payment</p>
                    </div>

                    <div>
                        <motion.div
                            whileHover={{ scale: 1.2, rotate: 10 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4"
                        >
                            🎧
                        </motion.div>
                        <h4 className="font-semibold">24/7 Support</h4>
                        <p className="text-gray-500 text-sm">Dedicated support</p>
                    </div>

                    <div>
                        <motion.div
                            whileHover={{ scale: 1.2, rotate: 10 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4"
                        >
                            🔄
                        </motion.div>
                        <h4 className="font-semibold">Easy Returns</h4>
                        <p className="text-gray-500 text-sm">30 day return policy</p>
                    </div>

                </div>
            </section>

            {/* 🔥 Newsletter Section */}
            <section className="bg-[#0f172a] text-white py-16">
                <div className="container-custom section-padding flex flex-col md:flex-row justify-between items-center gap-8">

                    <div>
                        <h2 className="text-3xl font-bold mb-3">
                            Subscribe to our Newsletter
                        </h2>
                        <p className="text-gray-400">
                            Get the latest updates on new products and upcoming sales.
                        </p>
                    </div>

                    <div className="flex w-full md:w-auto">
                        <div className="flex items-center bg-slate-800 rounded-l-lg px-4 w-full md:w-[320px]">
                            <Mail size={18} className="text-gray-400 mr-2" />
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="bg-transparent outline-none text-sm w-full py-3"
                            />
                        </div>
                        <motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="bg-linear-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg font-medium shadow-lg hover:shadow-2xl transition duration-300"
>
  Subscribe →
</motion.button>

                        {/* <button className="bg-blue-600 px-6 rounded-r-lg font-medium hover:bg-blue-700 transition">
                            Subscribe →
                        </button> */}
                    </div>

                </div>
            </section>

            {/* 🔥 Main Footer */}
            <footer className="bg-[#0f172a] text-white pt-16 pb-10 border-t border-slate-700">
                <div className="container-custom section-padding grid md:grid-cols-5 gap-10">

                    {/* Brand */}
                    <div>
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            ⚡ ELECTRO
                        </h2>
                        <p className="text-gray-400 text-sm mb-6">
                            Your one-stop destination for premium electronics.
                            We bring you the latest tech at the best prices.
                        </p>

                        <div className="text-gray-400 text-sm space-y-2">
                            <div className="flex items-center gap-2">
                                <MapPin size={16} />
                                123 Tech Street, Silicon Valley, CA
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone size={16} />
                                +1 (555) 123-4567
                            </div>
                        </div>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="font-semibold mb-4">Company</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li className="relative w-fit cursor-pointer group">
                                About Us
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </li>
                            <li className="relative w-fit cursor-pointer group">
                                Careers
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </li>
                            <li className="relative w-fit cursor-pointer group">
                                Blog
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </li>
                            <li className="relative w-fit cursor-pointer group">
                                Pages
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-semibold mb-4">Support</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li className="relative w-fit cursor-pointer group">
                                Help Center
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </li>
                            <li className="relative w-fit cursor-pointer group">
                                Safety Center
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </li>
                            <li className="relative w-fit cursor-pointer group">
                                Community
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </li>
                            <li className="relative w-fit cursor-pointer group">
                                FAQ
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-semibold mb-4">Legal</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li className="relative w-fit cursor-pointer group">
                                Privacy Policy
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </li>
                            <li className="relative w-fit cursor-pointer group">
                                Terms of Services
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </li>
                            <li className="relative w-fit cursor-pointer group">
                                Cokiee Policy
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </li>
                            <li className="relative w-fit cursor-pointer group">
                                Licencying
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </li>
                        </ul>
                    </div>

                    {/* Shop */}
                    <div>
                        <h4 className="font-semibold mb-4">Shop</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li className="relative w-fit cursor-pointer group">
                                About Product
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </li>
                            <li className="relative w-fit cursor-pointer group">
                                New Arrivals
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </li>
                            <li className="relative w-fit cursor-pointer group">
                                Best Sellers
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </li>
                            <li className="relative w-fit cursor-pointer group">
                                Special Offers
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom */}
                <div className="text-center text-gray-500 text-sm mt-16 border-t border-slate-700 pt-6">
                    © 2026 Electro. All rights reserved.
                </div>
            </footer>
        </>
    )
}

export default Footer