import { motion } from "framer-motion"
import headphone from "../assets/headphone.png"
import React from "react"
const Hero = () => {
  return (
    <section className="bg-[#efe7e2] pt-28 pb-24">
      <div className="container-custom section-padding grid md:grid-cols-2 items-center gap-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm text-red-500 mb-3">
            High Quality Headphones
          </p>

          <h1 className="text-5xl font-bold leading-tight">
            Micropack MHP <br />
            Headphone Black
          </h1>

          <p className="mt-5 text-gray-600 max-w-md">
            Experience premium sound with next-gen comfort.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Shop Now
          </motion.button>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
            src={headphone}
            alt="Headphone"
            className="w-95"
          />
        </motion.div>

      </div>
    </section>
  )
}

export default Hero