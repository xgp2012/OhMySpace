'use client'

import { useState, useEffect, useCallback } from 'react'
import { getStoredBg, setStoredBg, fetchRandomBg } from '@/lib/background'

export default function BackgroundImage() {
  const [bgUrl, setBgUrl] = useState<string | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const stored = getStoredBg()
    if (stored) {
      setBgUrl(stored)
    } else {
      fetchRandomBg().then((url) => {
        setBgUrl(url)
        setStoredBg(url)
      }).catch(() => {})
    }
  }, [])

  const changeBg = useCallback(async () => {
    setMenuOpen(false)
    setLoaded(false)
    try {
      const url = await fetchRandomBg()
      setBgUrl(url)
      setStoredBg(url)
    } catch {
      setBgUrl(null)
      setStoredBg(null)
    }
  }, [])

  const removeBg = useCallback(() => {
    setMenuOpen(false)
    setBgUrl(null)
    setStoredBg(null)
  }, [])

  return (
    <>
      {bgUrl && (
        <div
          className="fixed inset-0 z-0 pointer-events-none transition-opacity duration-700"
          style={{ opacity: loaded ? 1 : 0 }}
        >
          <img
            src={bgUrl}
            alt=""
            className="w-full h-full object-cover"
            onLoad={() => setLoaded(true)}
            onError={() => { setBgUrl(null); setStoredBg(null) }}
          />
          <div className="absolute inset-0 bg-black/40 dark:bg-black/60" />
        </div>
      )}

      <div className="fixed bottom-6 left-6 z-[9999] flex flex-col items-start gap-2">
        {menuOpen && (
          <div
            className="rounded-2xl p-2 flex flex-col gap-1"
            style={{
              background: 'var(--bg-card)',
              backdropFilter: 'blur(24px)',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--card-shadow)',
            }}
          >
            <button
              onClick={changeBg}
              className="text-xs whitespace-nowrap px-4 py-2 rounded-xl transition-colors hover:bg-[rgba(66,153,255,0.1)]"
              style={{ color: 'var(--text-primary)' }}
            >
              换一张
            </button>
            {bgUrl && (
              <button
                onClick={removeBg}
                className="text-xs whitespace-nowrap px-4 py-2 rounded-xl transition-colors hover:bg-[rgba(66,153,255,0.1)]"
                style={{ color: 'var(--text-secondary)' }}
              >
                恢复渐变
              </button>
            )}
          </div>
        )}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="w-10 h-10 rounded-full flex items-center justify-center shadow-xl backdrop-blur-xl transition-all duration-500 hover:scale-110 active:scale-95"
          style={{
            background: menuOpen ? 'linear-gradient(135deg, #4299ff, #7c4dff)' : 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            color: menuOpen ? '#fff' : 'var(--text-primary)',
          }}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </button>
      </div>
    </>
  )
}
