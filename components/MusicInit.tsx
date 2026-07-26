'use client'

import { useEffect } from 'react'
import { useMusic, type Song } from '@/lib/MusicContext'

export default function MusicInit({ songs }: { songs: Song[] }) {
  const { setSongs } = useMusic()
  useEffect(() => { setSongs(songs) }, [songs, setSongs])
  return null
}
