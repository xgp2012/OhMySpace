'use client'

import { useState, useEffect } from 'react'

function formatTime(d: Date) {
  return d.toLocaleTimeString('zh-CN', { hour12: false })
}

function formatDate(d: Date) {
  return d.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })
}

export default function ClockCard() {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    function tick() {
      setNow(new Date())
      const delay = 1000 - Date.now() % 1000
      timer = setTimeout(tick, delay)
    }
    tick()
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="card">
      <p className="card-label">⏰ 实时时钟</p>
      <p className="text-[42px] max-sm:text-[32px] font-light tracking-[2px] tabular-nums" style={{ color: 'var(--text-primary)' }}>
        {formatTime(now)}
      </p>
      <p className="text-[15px] mt-1" style={{ color: 'var(--text-secondary)' }}>{formatDate(now)}</p>
    </div>
  )
}
