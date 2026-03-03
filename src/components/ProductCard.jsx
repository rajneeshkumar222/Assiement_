import { motion } from "framer-motion"
import { Star, Heart, ShoppingCart } from "lucide-react"
import React from "react"
const ProductCard = ({ product }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="relative bg-white dark:bg-slate-800 rounded-2xl border dark:border-slate-700 overflow-hidden group transition-all duration-500 hover:shadow-2xl">
      {/* Wishlist Icon */}
      <button className="absolute top-4 right-4 bg-white dark:bg-slate-700 p-2 rounded-full shadow-md z-10 hover:text-red-500 transition">
        <Heart size={18} />
      </button>

      {/* Image */}
      <div className="relative bg-[#f4f4f4] dark:bg-slate-700 p-6 flex justify-center items-center overflow-hidden">
        <img
          src={product.image}
          className="h-44 object-contain transition duration-500 group-hover:scale-110"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg flex items-center gap-2">
            <ShoppingCart size={16} />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">

        <div className="flex items-center gap-1 text-orange-500 mb-2">
          {[...Array(4)].map((_, i) => (
            <Star key={i} size={16} fill="orange" stroke="orange" />
          ))}
          <span className="text-gray-500 dark:text-gray-400 text-sm ml-2">
            ({product.reviews})
          </span>
        </div>

        <h3 className="font-semibold text-lg mb-2 text-white">
          {product.name}
        </h3>

        <div className="flex items-center gap-3">
          <span className="text-blue-600 font-bold text-lg">
            ${product.price}
          </span>
          {product.oldPrice && (
            <span className="text-gray-400 line-through">
              ${product.oldPrice}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default ProductCard