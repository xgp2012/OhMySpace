'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

interface Post {
  slug: string
  title: string
  description?: string
  date: string
  tags: string[]
}

export default function SearchBar({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Post[]>([])
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!query.trim()) { setResults([]); return }
    const q = query.toLowerCase()
    setResults(
      posts.filter(
        p => p.title.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q))
      ).slice(0, 6)
    )
  }, [query, posts])

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setFocused(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleSelect = () => {
    setQuery('')
    setResults([])
    setFocused(false)
    inputRef.current?.blur()
  }

  return (
    <div ref={wrapRef} className="relative w-full max-w-md mx-auto mb-6">
      <div
        className="card !py-2.5 !px-4 flex items-center gap-2"
        style={{ cursor: 'text' }}
        onClick={() => inputRef.current?.focus()}
      >
        <svg className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          placeholder="搜索文章..."
          className="bg-transparent border-none outline-none text-sm w-full"
          style={{ color: 'var(--text-primary)' }}
        />
        {query && (
          <button onClick={() => { setQuery(''); setResults([]) }} className="text-xs shrink-0" style={{ color: 'var(--text-muted)' }}>
            ✕
          </button>
        )}
      </div>

      {focused && results.length > 0 && (
        <div
          className="absolute top-full left-0 right-0 mt-2 rounded-2xl overflow-hidden z-50"
          style={{
            background: 'var(--bg-card)', backdropFilter: 'blur(24px)',
            border: '1px solid var(--border-color)', boxShadow: 'var(--card-shadow)',
          }}
        >
          {results.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              onClick={handleSelect}
              className="block px-4 py-3 transition-colors hover:bg-[rgba(66,153,255,0.08)]"
            >
              <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{post.title}</p>
              {post.description && (
                <p className="text-xs mt-0.5 line-clamp-1" style={{ color: 'var(--text-secondary)' }}>{post.description}</p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
