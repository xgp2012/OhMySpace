'use client'

import { useState } from 'react'
import { useTheme, type ThemeId } from '@/lib/theme'

const THEME_ITEMS: { id: ThemeId; label: string; desc: string; colors: string[] }[] = [
  { id: 'ohmyspace-dark', label: 'OhMySpace', desc: '深邃暗色', colors: ['#0d1b2a', '#4299ff', '#7c4dff'] },
  { id: 'ohmyspace-light', label: 'OhMySpace', desc: '明亮浅色', colors: ['#eef3f8', '#4299ff', '#7c4dff'] },
  { id: 'metro-dark', label: 'Metro', desc: '极简深色', colors: ['#1a1a2e', '#00aba9', '#252540'] },
  { id: 'metro-light', label: 'Metro', desc: '极简浅色', colors: ['#f8f8f8', '#00aba9', '#ffffff'] },
]

export default function ThemeSelector() {
  const [open, setOpen] = useState(false)
  const { theme, setTheme, family } = useTheme()

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-20 z-[9999] w-10 h-10 rounded-full flex items-center justify-center shadow-xl backdrop-blur-xl transition-all duration-500 hover:scale-110 active:scale-95"
        style={{
          background: open ? 'linear-gradient(135deg, #4299ff, #7c4dff)' : 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          color: open ? '#fff' : 'var(--text-primary)',
        }}
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      </button>

      {open && (
        <div
          className="fixed bottom-24 right-20 z-[9999] rounded-2xl p-3 flex flex-col gap-2 min-w-[200px]"
          style={{
            background: 'var(--bg-card)',
            backdropFilter: 'blur(24px)',
            border: '1px solid var(--border-color)',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          <p className="text-xs font-medium px-2 pb-1" style={{ color: 'var(--text-muted)' }}>选择主题</p>
          {THEME_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => { setTheme(item.id); setOpen(false) }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200"
              style={{
                background: theme === item.id ? 'rgba(0,171,169,0.12)' : 'transparent',
                border: theme === item.id ? '1px solid rgba(0,171,169,0.2)' : '1px solid transparent',
              }}
            >
              <div className="flex gap-0.5">
                {item.colors.map((c, i) => (
                  <div key={i} className="w-4 h-4 rounded-full" style={{ background: c, boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
                ))}
              </div>
              <div className="text-left">
                <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{item.label}</div>
                <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{item.desc}</div>
              </div>
              {theme === item.id && (
                <span className="ml-auto text-xs" style={{ color: '#00aba9' }}>✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </>
  )
}
