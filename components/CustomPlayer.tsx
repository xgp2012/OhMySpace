'use client'

import { useRef, useState, useCallback } from 'react'
import { useMusic } from '@/lib/MusicContext'

function formatTime(t: number): string {
  if (!t || isNaN(t)) return '0:00'
  return `${Math.floor(t / 60)}:${Math.floor(t % 60).toString().padStart(2, '0')}`
}

export default function CustomPlayer() {
  const {
    songs, currentIndex, isPlaying, currentTime, duration, volume,
    activeLine, lyrics, currentSong, progress,
    togglePlay, next, prev, setVolume, switchTo,
  } = useMusic()

  const progressRef = useRef<HTMLDivElement>(null)
  const volumeRef = useRef<HTMLDivElement>(null)
  const lyricWrapRef = useRef<HTMLDivElement>(null)
  const [userScrolling, setUserScrolling] = useState(false)
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  const handleSeek = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!duration || !progressRef.current) return
    const rect = progressRef.current.getBoundingClientRect()
    const pct = (e.clientX - rect.left) / rect.width
    const audio = document.querySelector('audio')
    if (audio) audio.currentTime = pct * duration
  }, [duration])

  const handleVolume = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!volumeRef.current) return
    const rect = volumeRef.current.getBoundingClientRect()
    const v = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    const audio = document.querySelector('audio')
    if (audio) audio.volume = v
    setVolume(v)
  }, [setVolume])

  const scrollToLine = useCallback((index: number) => {
    const wrap = lyricWrapRef.current
    if (!wrap) return
    const lines = wrap.querySelectorAll('[data-lyric-line]')
    if (lines[index]) {
      const target = lines[index] as HTMLElement
      const wrapRect = wrap.getBoundingClientRect()
      const targetRect = target.getBoundingClientRect()
      const offset = targetRect.top - wrapRect.top - wrapRect.height / 2 + targetRect.height / 2
      wrap.scrollBy({ top: offset, behavior: 'smooth' })
    }
  }, [])

  if (!currentSong) return null

  return (
    <div className="card col-span-full">
      <p className="card-label">🎵 音乐播放器</p>

      <div className="flex gap-5 max-sm:flex-col">
        <div className="flex flex-col items-center gap-3 shrink-0">
          <div
            className="w-36 h-36 max-sm:w-28 max-sm:h-28 rounded-2xl bg-cover bg-center shadow-lg"
            style={{ backgroundImage: `url(${currentSong.cover})` }}
          />
          <div className="text-center">
            <p className="text-sm font-medium max-w-[144px] truncate" style={{ color: 'var(--text-primary)' }}>
              {currentSong.name}
            </p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{currentSong.artist}</p>
          </div>

          <div className="flex items-center gap-3">
            <button className="skip-btn" onClick={prev}>⏮</button>
            <button className="play-btn" onClick={togglePlay}>
              {isPlaying ? '⏸' : '▶'}
            </button>
            <button className="skip-btn" onClick={next}>⏭</button>
          </div>

          <div className="flex items-center gap-2 w-full px-1">
            <span className="text-xs tabular-nums min-w-[32px]" style={{ color: 'var(--text-muted)' }}>
              {formatTime(currentTime)}
            </span>
            <div
              ref={progressRef}
              className="flex-1 h-1 rounded-full cursor-pointer"
              style={{ background: 'rgba(100,180,255,0.1)' }}
              onClick={handleSeek}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#4299ff] to-[#7c4dff]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs tabular-nums min-w-[32px]" style={{ color: 'var(--text-muted)' }}>
              {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-2 w-full px-1">
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>🔊</span>
            <div
              ref={volumeRef}
              className="flex-1 h-1 rounded-full cursor-pointer"
              style={{ background: 'rgba(100,180,255,0.1)' }}
              onClick={handleVolume}
            >
              <div
                className="h-full rounded-full"
                style={{ width: `${volume * 100}%`, background: 'rgba(160,195,225,0.3)' }}
              />
            </div>
          </div>
        </div>

        <div
          ref={lyricWrapRef}
          className="flex-1 max-h-[300px] overflow-y-auto pr-2 scroll-smooth"
          onScroll={() => {
            setUserScrolling(true)
            if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current)
            scrollTimerRef.current = setTimeout(() => setUserScrolling(false), 2000)
          }}
        >
          {lyrics.length === 0 && (
            <div className="text-sm text-center py-10" style={{ color: 'var(--text-muted)' }}>暂无歌词</div>
          )}
          {lyrics.map((line, i) => (
            <div
              key={i}
              data-lyric-line
              style={{
                padding: '6px 12px',
                fontSize: i === activeLine ? '16px' : '14px',
                color: i === activeLine ? 'var(--text-lyric-active)'
                  : activeLine > 0 && i === activeLine - 1 ? 'var(--text-lyric-prev)' : 'var(--text-lyric)',
                fontWeight: i === activeLine ? 600 : 400,
                transition: 'all 0.25s ease', borderRadius: 8, lineHeight: 1.6,
                background: i === activeLine ? 'rgba(66, 153, 255, 0.08)' : 'transparent',
              }}
            >
              {line.text}
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-1.5 mt-3.5 pt-3.5 flex-wrap" style={{ borderTop: '1px solid var(--border-color)' }}>
        {songs.map((song, i) => (
          <button
            key={i}
            onClick={() => switchTo(i)}
            style={{
              padding: '4px 12px', borderRadius: 9999, fontSize: 12, border: 'none', cursor: 'pointer',
              transition: 'all 0.2s ease',
              color: i === currentIndex ? '#4299ff' : 'var(--text-muted)',
              background: i === currentIndex ? 'rgba(66, 153, 255, 0.12)' : 'rgba(100, 180, 255, 0.04)',
              fontWeight: i === currentIndex ? 500 : 400,
            }}
          >
            {song.name}
          </button>
        ))}
      </div>

      <style>{`
        .play-btn {
          background: linear-gradient(135deg, #4299ff, #7c4dff);
          border: none; cursor: pointer; width: 48px; height: 48px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 22px; color: #fff;
          box-shadow: 0 4px 16px rgba(66, 153, 255, 0.25);
          transition: transform 0.15s ease;
        }
        .play-btn:hover { transform: scale(1.05); box-shadow: 0 6px 20px rgba(66, 153, 255, 0.35); }
        .skip-btn {
          background: none; border: none; cursor: pointer; width: 32px; height: 32px;
          border-radius: 50%; display: flex; align-items: center; justify-content: center;
          font-size: 16px; color: var(--text-secondary); transition: background 0.15s ease;
        }
        .skip-btn:hover { background: rgba(100, 180, 255, 0.08); color: var(--text-primary); }
      `}</style>
    </div>
  )
}
