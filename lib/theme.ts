'use client'

import { useCallback, useState, useEffect } from 'react'

const STORAGE_KEY = 'ohmyspace-theme'

export type ThemeId = 'ohmyspace-dark' | 'ohmyspace-light' | 'metro-dark' | 'metro-light'
export type ThemeFamily = 'ohmyspace' | 'metro'
export type ThemeMode = 'dark' | 'light'

const ALL_THEMES: ThemeId[] = ['ohmyspace-dark', 'ohmyspace-light', 'metro-dark', 'metro-light']

function parseThemeId(id: string): { family: ThemeFamily; mode: ThemeMode } {
  if (id === 'dark' || id === 'ohmyspace-dark') return { family: 'ohmyspace', mode: 'dark' }
  if (id === 'light' || id === 'ohmyspace-light') return { family: 'ohmyspace', mode: 'light' }
  if (id === 'metro' || id === 'metro-dark') return { family: 'metro', mode: 'dark' }
  if (id === 'metro-light') return { family: 'metro', mode: 'light' }
  return { family: 'ohmyspace', mode: 'dark' }
}

function getSystemMode(): ThemeMode {
  if (typeof window === 'undefined') return 'dark'
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function getStoredTheme(): ThemeId {
  if (typeof window === 'undefined') return 'ohmyspace-dark'
  let stored: string | null = null
  try { stored = localStorage.getItem(STORAGE_KEY) } catch { }
  if (stored) {
    const { family, mode } = parseThemeId(stored)
    return `${family}-${mode}` as ThemeId
  }
  const mode = getSystemMode()
  return `ohmyspace-${mode}` as ThemeId
}

function applyTheme(id: ThemeId) {
  const attr = id === 'ohmyspace-dark' ? '' : id
  if (attr) document.documentElement.setAttribute('data-theme', attr)
  else document.documentElement.removeAttribute('data-theme')
  const { mode } = parseThemeId(id)
  document.documentElement.classList.toggle('dark', mode === 'dark')
}

export function useTheme() {
  const [themeId, setThemeIdState] = useState<ThemeId>('ohmyspace-dark')

  useEffect(() => {
    const id = getStoredTheme()
    setThemeIdState(id)
    applyTheme(id)
  }, [])

  const setTheme = useCallback((id: ThemeId) => {
    setThemeIdState(id)
    applyTheme(id)
    try { localStorage.setItem(STORAGE_KEY, id) } catch { }
    // Sync dark class for Tailwind `dark:` utilities
    const { mode } = parseThemeId(id)
    document.documentElement.classList.toggle('dark', mode === 'dark')
  }, [])

  const toggleMode = useCallback(() => {
    const { family, mode } = parseThemeId(themeId)
    const newMode: ThemeMode = mode === 'dark' ? 'light' : 'dark'
    const newId = `${family}-${newMode}` as ThemeId
    setTheme(newId)
  }, [themeId, setTheme])

  const setFamily = useCallback((family: ThemeFamily) => {
    const { mode } = parseThemeId(themeId)
    const newId = `${family}-${mode}` as ThemeId
    setTheme(newId)
  }, [themeId, setTheme])

  const cycleTheme = useCallback(() => {
    const idx = ALL_THEMES.indexOf(themeId)
    const next = ALL_THEMES[(idx + 1) % ALL_THEMES.length]
    setTheme(next)
  }, [themeId, setTheme])

  const { family, mode } = parseThemeId(themeId)

  return {
    theme: themeId,
    family,
    mode,
    isDark: mode === 'dark',
    isMetro: family === 'metro',
    setTheme,
    toggleMode,
    setFamily,
    cycleTheme,
    allThemes: ALL_THEMES,
  }
}
