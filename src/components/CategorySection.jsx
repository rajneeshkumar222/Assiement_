import laptop from "../assets/laptop.png"
import phone from "../assets/phone.png"
import headphone from "../assets/headphone.png"
import watch from "../assets/watch.png"
import { motion } from "framer-motion"
import React from "react"

const categories = [
  { image: laptop, name: "Laptop" },
  { image: phone, name: "Phone" },
  { image: headphone, name: "Audio" },
  { image: watch, name: "Accessories" },
]

const CategorySection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container-custom section-padding">

        <h2 className="text-2xl font-bold mb-10">
          Browse by Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="card p-8 flex flex-col items-center"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-14 h-14 object-contain"
              />
              <p className="mt-4 font-medium">
                {cat.name}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default CategorySection