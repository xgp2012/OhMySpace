const STORAGE_KEY = 'ohmyspace-bg'

declare global {
  interface Window { __BG_API__?: string }
}

function getApiUrl(): string {
  if (typeof window !== 'undefined' && window.__BG_API__) return window.__BG_API__
  return 'https://t.alcy.cc/fj'
}

export function getStoredBg(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(STORAGE_KEY)
}

export function setStoredBg(url: string | null) {
  if (typeof window === 'undefined') return
  if (url) localStorage.setItem(STORAGE_KEY, url)
  else localStorage.removeItem(STORAGE_KEY)
}

export function fetchRandomBg(): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img.currentSrc || img.src)
    img.onerror = () => reject(new Error('bg load failed'))
    img.src = getApiUrl()
  })
}
