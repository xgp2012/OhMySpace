'use client'

import { useState, useEffect } from 'react'

export default function SiteDashboard({ postCount = 0 }: { postCount?: number }) {
  const [mounted, setMounted] = useState(false)
  const [visitCount, setVisitCount] = useState(0)

  useEffect(() => {
    setMounted(true)
    const stored = localStorage.getItem('ohmyspace-visits')
    const count = stored ? parseInt(stored) + 1 : 1
    localStorage.setItem('ohmyspace-visits', count.toString())
    setVisitCount(count)
  }, [])

  const buildDate = new Date('2026-07-26')
  const daysSince = Math.floor((Date.now() - buildDate.getTime()) / (1000 * 60 * 60 * 24))

  if (!mounted) return null

  return (
    <div className="card !py-4 !px-6">
      <div className="flex items-center justify-center gap-8 max-sm:gap-4 flex-wrap text-center">
        <StatItem value={postCount} label="文章" />
        <div className="w-px h-8" style={{ background: 'var(--border-color)' }} />
        <StatItem value={visitCount} label="访问" />
        <div className="w-px h-8" style={{ background: 'var(--border-color)' }} />
        <StatItem value={`${daysSince} 天`} label="建站" />
      </div>
    </div>
  )
}

function StatItem({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="text-center">
      <div className="text-lg font-black" style={{ background: 'linear-gradient(135deg, #4299ff, #7c4dff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        {value}
      </div>
      <div className="text-[10px] font-bold uppercase tracking-widest mt-0.5" style={{ color: 'var(--text-label)' }}>{label}</div>
    </div>
  )
}
