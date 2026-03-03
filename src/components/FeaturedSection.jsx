import ProductCard from "./ProductCard"
import mouse from "../assets/mouse.png"
import headphone from "../assets/headphone.png"
import camera from "../assets/camera.png"
import speaker from "../assets/speaker.png"
import React from "react"
import { motion } from "framer-motion"
const products = [
    { name: "Gaming Mouse", price: 179, image: mouse },
    { name: "Wireless Headphone", price: 340, image: headphone },
    { name: "DSLR Camera", price: 239, image: camera },
    { name: "Orange Headphone", price: 349, image: speaker },
]

const FeaturedSection = () => {
    return (
        <section className="py-24 bg-[#f6f6f6]">
            <div className="container-custom section-padding">

                <div className="flex justify-between items-center mb-12">
                    <h2 className="text-2xl font-bold">
                        Featured Products
                    </h2>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-linear-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg font-medium shadow-lg hover:shadow-2xl transition duration-300"
                    >
                        View All Products →
                    </motion.button>
                </div>

                <div className="grid md:grid-cols-4 gap-8">
                    {products.map((product, i) => (
                        <ProductCard key={i} product={product} />
                    ))}
                </div>

            </div>
        </section>
    )
}

export default FeaturedSection