import phone from "../assets/phone.png"
import headphone from "../assets/headphone.png"
import speaker from "../assets/speaker.png"
import React from "react"
import { motion } from "framer-motion"
const NewArrivalSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container-custom section-padding">

        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-2xl font-bold">
              New Arrivals
            </h2>
            <div className="w-12 h-1 bg-blue-600 mt-2 rounded"></div>
          </div>

          <motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="bg-linear-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg font-medium shadow-lg hover:shadow-2xl transition duration-300"
>
  Shop Now →
</motion.button>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Big Card */}
          <div className="bg-[#ead9cf] rounded-3xl p-10 flex flex-col justify-between">
            <div>
              <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                NEW RELEASE
              </span>

              <h3 className="text-3xl font-bold mt-6">
                Samsung Galaxy Note20 Ultra 5G
              </h3>

              <p className="text-gray-700 mt-4">
                Experience next level mobile technology.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span className="text-blue-600 font-bold text-xl">
                  $1,199
                </span>
                <span className="line-through text-gray-500">
                  $1,399
                </span>
              </div>

             <motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="bg-linear-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg font-medium shadow-lg hover:shadow-2xl transition duration-300"
>
  Shop Now →
</motion.button>
            </div>

            <img
              src={phone}
              className="mt-10 max-h-72 object-contain self-center"
            />
          </div>

          {/* Right Small Cards */}
          <div className="space-y-6">

            <div className="bg-white border rounded-2xl p-6 flex items-center justify-between">
              <div className="flex gap-5 items-center">
                <img src={headphone} className="h-20 object-contain" />
                <div>
                  <h4 className="font-semibold">
                    Galaxy Z Fold Wireless Headphone
                  </h4>
                  <p className="text-blue-600 font-bold">$79.00</p>
                </div>
              </div>
            </div>

            <div className="bg-white border rounded-2xl p-6 flex items-center justify-between">
              <div className="flex gap-5 items-center">
                <img src={speaker} className="h-20 object-contain" />
                <div>
                  <h4 className="font-semibold">
                    Sony Turbo Advanced Water Speaker
                  </h4>
                  <p className="text-blue-600 font-bold">$59.00</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default NewArrivalSection