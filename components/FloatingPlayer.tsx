'use client'

import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { useMusic } from '@/lib/MusicContext'

export default function FloatingPlayer() {
  const pathname = usePathname()
  const { currentSong, isPlaying, togglePlay, next, currentLyricText } = useMusic()

  if (!currentSong || pathname === '/') return null

  return (
    <div className="fixed bottom-6 right-6 z-[9999]" style={{ pointerEvents: 'none' }}>
      <motion.div
        drag
        dragMomentum={false}
        style={{ touchAction: 'none' }}
        animate={{ opacity: 1, scale: 1, pointerEvents: 'auto' }}
        initial={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="flex items-center gap-3 bg-white/70 dark:bg-[rgba(15,25,45,0.75)] backdrop-blur-xl border border-[var(--border-color)] shadow-2xl p-2 pr-4 rounded-full transition-colors duration-700 cursor-grab active:cursor-grabbing"
      >
        <div
          className="w-10 h-10 rounded-full border border-white/50 shadow-sm flex-shrink-0 overflow-hidden relative"
          style={{
            animationName: 'spin',
            animationDuration: '6s',
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            animationPlayState: isPlaying ? 'running' : 'paused',
          }}
        >
          <img src={currentSong.cover} alt="cover" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white/80 backdrop-blur-sm rounded-full shadow-inner" />
        </div>

        <div className="flex flex-col w-32 max-w-[120px] overflow-hidden pointer-events-none">
          <span className="text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>{currentSong.name}</span>
          <span className="text-[10px] truncate" style={{ color: 'var(--text-secondary)' }}>{currentLyricText}</span>
        </div>

        <div className="flex items-center gap-2 ml-1">
          <button
            onClick={(e) => { e.stopPropagation(); togglePlay() }}
            onPointerDown={(e) => e.stopPropagation()}
            className="w-8 h-8 rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #4299ff, #7c4dff)' }}
          >
            {isPlaying ? (
              <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
            ) : (
              <svg className="w-3.5 h-3.5 ml-0.5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            )}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); next() }}
            onPointerDown={(e) => e.stopPropagation()}
            className="cursor-pointer" style={{ color: 'var(--text-secondary)' }}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
          </button>
        </div>
      </motion.div>

      <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
