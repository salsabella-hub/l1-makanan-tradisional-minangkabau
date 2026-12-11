import { useState } from 'react'
 
export default function Card3D({ children }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
 
  function handleMove(e) {
    if (e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width - 0.5
    const y = (e.clientY - box.top) / box.height - 0.5
    setTilt({ x: -y * 14, y: x * 14 })
  }
 
  return (
    <div
      className="h-full perspective-distant"
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <div
        className="h-full rounded-2xl border-2 border-hitam bg-white p-5
          shadow-[8px_8px_0_var(--color-hitam)]
          transform-3d transition-transform duration-200"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        {children}
      </div>
    </div>
  )
}
