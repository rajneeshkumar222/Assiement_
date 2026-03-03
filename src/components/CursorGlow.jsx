import { useEffect, useState } from "react"
import React from "react"

const CursorGlow = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const move = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", move)
    return () => window.removeEventListener("mousemove", move)
  }, [])

  return (
    <div
      className="fixed pointer-events-none z-999 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl transition-transform duration-75"
      style={{
        left: position.x - 80,
        top: position.y - 80,
      }}
    />
  )
}

export default CursorGlow