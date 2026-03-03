import { motion, useScroll } from "framer-motion"
import Home from "./pages/Home"
import CursorGlow from "./components/CursorGlow"
import { useState, useEffect } from "react"
import React from "react"

function App() {
  const { scrollYProgress } = useScroll()
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  return (
    <>
      <CursorGlow />

      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-0.75 bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 origin-left z-[1000]"
      />

      {/* <Home darkMode={darkMode} setDarkMode={setDarkMode} /> */}
      <Home />
    </>
  )
}

export default App