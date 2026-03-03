import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import CategorySection from "../components/CategorySection"
import FeaturedSection from "../components/FeaturedSection"
import NewArrivalSection from "../components/NewArrivalSection"
import Footer from "../components/Footer"
import React from "react"
import { motion } from "framer-motion"
const Home = ({ darkMode, setDarkMode }) => {
  return (
    <>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero />
      <CategorySection />
      <FeaturedSection />
      <NewArrivalSection />
      <Footer />
      {/* 🔥 Scroll To Top Button */}
<motion.button
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  whileHover={{ scale: 1.15 }}
  whileTap={{ scale: 0.9 }}
  transition={{ type: "spring", stiffness: 300 }}
  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
  className="fixed bottom-6 right-6 z-50 
             bg-linear-to-r from-blue-600 to-indigo-600 
             text-white w-12 h-12 rounded-full 
             shadow-lg hover:shadow-2xl 
             flex items-center justify-center"
>
  ↑
</motion.button>
    </>
  )
}

export default Home