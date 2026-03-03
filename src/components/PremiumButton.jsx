import { motion } from "framer-motion"

const PremiumButton = ({ children, className = "", ...props }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className={`relative overflow-hidden px-6 py-3 rounded-lg font-medium text-white bg-blue-600 ${className}`}
      {...props}
    >
      <span className="relative z-10">{children}</span>

      {/* Shine Effect */}
      <motion.span
        initial={{ x: "-100%" }}
        whileHover={{ x: "200%" }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent"
      />
    </motion.button>
  )
}

export default PremiumButton