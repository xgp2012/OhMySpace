'use client'

import { useEffect, useRef } from 'react'

export default function ClickEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let ripples: {
      x: number; y: number; r: number; opacity: number; velocity: number
    }[] = []

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    window.addEventListener('resize', resize)
    resize()

    function handleClick(e: MouseEvent) {
      ripples.push({ x: e.clientX, y: e.clientY, r: 0, opacity: 0.6, velocity: 2.5 })
    }
    window.addEventListener('click', handleClick)

    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.shadowBlur = 15
      ctx.shadowColor = 'rgba(66, 153, 255, 0.5)'

      for (let i = 0; i < ripples.length; i++) {
        const rip = ripples[i]
        rip.r += rip.velocity
        rip.velocity *= 0.96
        rip.opacity -= 0.015

        ctx.beginPath()
        ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(66, 153, 255, ${rip.opacity})`
        ctx.lineWidth = 2
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(rip.x, rip.y, rip.r * 0.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(124, 77, 255, ${rip.opacity * 0.3})`
        ctx.fill()

        if (rip.opacity <= 0) { ripples.splice(i, 1); i-- }
      }
      requestAnimationFrame(animate)
    }

    const frame = requestAnimationFrame(animate)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('click', handleClick)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[9999]" />
}
