import { useRef } from "react"
import React from "react"
const MagneticButton = ({ children }) => {
  const ref = useRef(null)

  const handleMouseMove = (e) => {
    const { left, top, width, height } = ref.current.getBoundingClientRect()
    const x = e.clientX - (left + width / 2)
    const y = e.clientY - (top + height / 2)
    ref.current.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`
  }

  const handleMouseLeave = () => {
    ref.current.style.transform = `translate(0px,0px)`
  }

  return (
    <button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glow-btn px-6 py-3 bg-blue-500 rounded-xl font-semibold transition duration-300"
    >
      {children}
    </button>
  )
}

export default MagneticButton