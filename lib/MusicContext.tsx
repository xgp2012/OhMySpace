'use client'

import { createContext, useContext, useState, useRef, useCallback, useEffect, useMemo } from 'react'

export interface Song {
  name: string
  artist: string
  cover: string
  lyricText: string
  audioUrl: string
}

interface LyricLine {
  time: number
  text: string
}

function parseLrc(text: string): LyricLine[] {
  if (!text) return []
  return text.split('\n').reduce((acc: LyricLine[], line) => {
    const m = line.match(/\[(\d{2}):(\d{2})\.(\d{2,3})\]\s*(.*)/)
    if (m) {
      const ms = m[3].length === 2 ? parseInt(m[3]) * 10 : parseInt(m[3])
      const text = m[4].trim()
      if (text) acc.push({ time: parseInt(m[1]) * 60 + parseInt(m[2]) + ms / 1000, text })
    }
    return acc
  }, [])
}

interface MusicContextType {
  songs: Song[]
  currentIndex: number
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  activeLine: number
  lyrics: LyricLine[]
  currentSong: Song | null
  progress: number
  currentLyricText: string
  setSongs: (songs: Song[]) => void
  togglePlay: () => void
  next: () => void
  prev: () => void
  setVolume: (v: number) => void
  switchTo: (i: number) => void
}

const MusicContext = createContext<MusicContextType>(null!)

export function useMusic() { return useContext(MusicContext) }

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [songs, setSongs] = useState<Song[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolumeState] = useState(0.7)
  const [activeLine, setActiveLine] = useState(-1)

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const unmutedRef = useRef(false)

  const currentSong = songs[currentIndex] || null
  const lyrics = useMemo(() => parseLrc(currentSong?.lyricText || ''), [currentSong?.lyricText])
  const progress = duration ? (currentTime / duration) * 100 : 0

  const currentLyricText = useMemo(() => {
    if (activeLine < 0 || activeLine >= lyrics.length) return ''
    return lyrics[activeLine].text
  }, [activeLine, lyrics])

  useEffect(() => {
    setCurrentTime(0)
    setDuration(0)
    setActiveLine(-1)
    unmutedRef.current = false
  }, [currentIndex])

  useEffect(() => {
    if (!audioRef.current) return
    audioRef.current.volume = volume
  }, [volume])

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return
    if (isPlaying) { audioRef.current.pause(); setIsPlaying(false) }
    else { audioRef.current.play().catch(() => {}); setIsPlaying(true) }
  }, [isPlaying])

  const switchTo = useCallback((i: number) => {
    if (i === currentIndex) return
    setCurrentIndex(i)
    setIsPlaying(true)
    if (audioRef.current) audioRef.current.play().catch(() => {})
  }, [currentIndex])

  const next = useCallback(() => {
    switchTo(currentIndex === songs.length - 1 ? 0 : currentIndex + 1)
  }, [currentIndex, songs.length, switchTo])

  const prev = useCallback(() => {
    switchTo(currentIndex === 0 ? songs.length - 1 : currentIndex - 1)
  }, [currentIndex, songs.length, switchTo])

  const setVolume = useCallback((v: number) => {
    setVolumeState(v)
    if (audioRef.current) audioRef.current.volume = v
  }, [])

  const syncLyric = useCallback(() => {
    let newActive = -1
    for (let i = lyrics.length - 1; i >= 0; i--) {
      if (currentTime >= lyrics[i].time) { newActive = i; break }
    }
    setActiveLine(newActive)
  }, [currentTime, lyrics])

  useEffect(() => { syncLyric() }, [syncLyric])

  const onTimeUpdate = useCallback(() => {
    if (audioRef.current) setCurrentTime(audioRef.current.currentTime)
  }, [])
  const onLoaded = useCallback(() => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration)
      audioRef.current.volume = volume
    }
    if (isPlaying && audioRef.current) audioRef.current.play().catch(() => {})
  }, [isPlaying, volume])
  const onPlaying = useCallback(() => {
    if (!unmutedRef.current && audioRef.current) { audioRef.current.muted = false; unmutedRef.current = true }
  }, [])

  return (
    <MusicContext.Provider value={{
      songs, currentIndex, isPlaying, currentTime, duration, volume,
      activeLine, lyrics, currentSong, progress, currentLyricText,
      setSongs, togglePlay, next, prev, setVolume, switchTo,
    }}>
      {children}
      <audio
        ref={audioRef}
        src={currentSong?.audioUrl || ''}
        muted
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoaded}
        onPlaying={onPlaying}
        onEnded={next}
        onError={() => setIsPlaying(false)}
      />
    </MusicContext.Provider>
  )
}
