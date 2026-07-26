'use client'

import { useEffect, useState } from 'react'

interface Blade {
  id: number; height: number; width: number; delay: number; duration: number
  opacity: number; left: string; isLeftCurve: boolean
}

export default function WindyGrass() {
  const [blades, setBlades] = useState<Blade[]>([])

  useEffect(() => {
    setBlades(Array.from({ length: 120 }).map((_, i) => ({
      id: i, height: 20 + Math.random() * 40, width: 1 + Math.random() * 2,
      delay: Math.random() * -8, duration: 3 + Math.random() * 4,
      opacity: 0.15 + Math.random() * 0.3,
      left: `${(i / 120) * 100 + (Math.random() - 0.5) * 0.8}%`,
      isLeftCurve: Math.random() > 0.5,
    })))
  }, [])

  return (
    <div className="fixed bottom-0 left-0 w-full h-24 pointer-events-none z-0 overflow-hidden">
      <style>{`@keyframes swayGrass { 0% { transform: rotate(-5deg); } 100% { transform: rotate(15deg); } }`}</style>
      {blades.map(blade => (
        <div
          key={blade.id}
          className="absolute bottom-0 origin-bottom flex items-end"
          style={{
            left: blade.left, height: `${blade.height}px`, width: `${blade.width * 4}px`, opacity: blade.opacity,
            animation: `swayGrass ${blade.duration}s ease-in-out infinite alternate`, animationDelay: `${blade.delay}s`,
          }}
        >
          <div
            className="w-full h-full transition-all duration-1000 rounded-tr-full rounded-br-full"
            style={{
              width: `${blade.width}px`,
              background: 'linear-gradient(to top, rgba(100,180,255,0.4), transparent)',
              borderRadius: blade.isLeftCurve ? '100% 0 0 100%' : '0 100% 100% 0',
              transform: blade.isLeftCurve ? 'translateX(50%)' : 'translateX(-50%)',
            }}
          />
        </div>
      ))}
    </div>
  )
}
