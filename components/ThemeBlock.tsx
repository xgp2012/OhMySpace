'use client'

import { useTheme } from '@/lib/theme'

export default function ThemeBlock() {
  const { mode, isMetro, toggleMode } = useTheme()
  const isDark = mode === 'dark'

  return (
    <div
      onClick={toggleMode}
      className="card !p-6 flex flex-col items-center justify-center cursor-pointer group transition-all duration-500 hover:scale-[1.02] min-h-[200px]"
    >
      <div className="relative w-20 h-20 rounded-full overflow-hidden mb-3 shadow-inner flex-shrink-0">
        <div
          className="absolute inset-0 transition-transform duration-700"
          style={{ transform: isDark ? 'translateY(0)' : 'translateY(-100%)', background: 'linear-gradient(to bottom right, #1e1b4b, #0f172a)' }}
        />
        <div
          className="absolute inset-0 transition-transform duration-700"
          style={{ transform: isDark ? 'translateY(100%)' : 'translateY(0)', background: isMetro ? '#00aba9' : 'linear-gradient(to top left, #7dd3fc, #fef08a)' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 text-3xl drop-shadow-md"
          style={{ opacity: isDark ? 0 : 1, transform: isDark ? 'translate(-50%, -50%) rotate(90deg) scale(0.5)' : 'translate(-50%, -50%) rotate(0deg) scale(1)' }}
        >
          {isMetro ? '☀' : '🌸'}
        </div>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 text-3xl drop-shadow-md"
          style={{ opacity: isDark ? 1 : 0, transform: isDark ? 'translate(-50%, -50%) rotate(0deg) scale(1)' : 'translate(-50%, -50%) rotate(-90deg) scale(0.5)' }}
        >
          {isMetro ? '🌙' : '✨'}
        </div>
      </div>
      <div className="text-center z-10 mt-auto">
        <h3 className="text-xl font-bold transition-colors duration-500" style={{ color: 'var(--text-primary)' }}>
          {isDark ? (isMetro ? '夜间模式' : '夜间模式') : (isMetro ? '日间模式' : '日间模式')}
        </h3>
        <p className="text-sm font-medium mt-1" style={{ color: 'var(--text-secondary)' }}>
          {isMetro ? (isDark ? '深色磁贴' : '浅色磁贴') : (isDark ? '深邃星空' : '晨曦微光')}
        </p>
      </div>
    </div>
  )
}
