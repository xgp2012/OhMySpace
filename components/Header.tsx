'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  const pathname = usePathname()

  return (
    <nav className="card !py-2.5 !px-5 flex items-center justify-between">
      <Link href="/" className="text-sm font-semibold bg-gradient-to-r from-[#42a5f5] to-[#7c4dff] bg-clip-text text-transparent">
        OhMySpace
      </Link>
      <div className="flex items-center gap-1">
        <Link href="/" className={`nav-link ${pathname === '/' ? 'active' : ''}`}>首页</Link>
        <Link href="/blog" className={`nav-link ${pathname.startsWith('/blog') ? 'active' : ''}`}>博客</Link>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="nav-link">GitHub</a>
        <ThemeToggle />
      </div>
    </nav>
  )
}
