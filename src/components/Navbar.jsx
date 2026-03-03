import { ShoppingCart, User } from "lucide-react"
import { motion } from "framer-motion"
import React from "react"
const Navbar = () => {
    return (
        <motion.nav
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-white border-b"
        >
            <div className="container-custom section-padding flex justify-between items-center py-5">

                {/* Logo */}
                <h1 className="text-2xl font-bold tracking-wide">
                    ELECTRO
                </h1>

                {/* Links */}
                <div className="hidden md:flex gap-10 text-gray-600 font-medium">
                    <a className="relative group cursor-pointer">
                        Home
                        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                    </a>
                    <a className="relative group cursor-pointer">
                        Categories
                        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                    </a>
                    <a className="relative group cursor-pointer">
                        Product
                        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                    </a>
                    <a className="relative group cursor-pointer">
                        Contact
                        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                    </a>
                </div>

                {/* Icons */}
                <div className="flex gap-5 text-gray-600">
                    <ShoppingCart className="cursor-pointer hover:text-blue-600 transition" />
                    <User className="cursor-pointer hover:text-blue-600 transition" />
                </div>

            </div>
        </motion.nav>
    )
}

export default Navbar