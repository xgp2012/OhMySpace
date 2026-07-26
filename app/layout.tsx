import type { ReactNode } from 'react'
import './globals.css'
import { MusicProvider } from '@/lib/MusicContext'
import FloatingPlayer from '@/components/FloatingPlayer'
import ClickEffect from '@/components/ClickEffect'
import WindyGrass from '@/components/WindyGrass'
import BackgroundImage from '@/components/BackgroundImage'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'OhMySpace - 个人主页',
  description: '个人主页与博客系统',
}

const themeScript = `
  (function(){
    var key='ohmyspace-theme';
    var theme=localStorage.getItem(key);
    if(!theme){theme=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}
    if(theme==='light'){document.documentElement.setAttribute('data-theme','light')}
  })()
`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <MusicProvider>
          {/* Background visual layer */}
          <div className="fixed inset-0 pointer-events-none z-0">
            <div
              className="absolute inset-0 opacity-60 dark:opacity-20 transition-opacity duration-1000"
              style={{
                background: 'linear-gradient(-45deg, #4299ff, #7c4dff, #42a5f5, #64b5f6)',
                backgroundSize: '400% 400%',
                animation: 'gradientMove 15s ease infinite',
                mixBlendMode: 'overlay',
              }}
            />
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#4299ff]/20 dark:bg-[#4299ff]/10 blur-[100px] rounded-full mix-blend-overlay" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#7c4dff]/20 dark:bg-[#7c4dff]/10 blur-[100px] rounded-full mix-blend-overlay" />
          </div>

          <BackgroundImage />
          <WindyGrass />
          <ClickEffect />

          <div className="relative z-10 flex flex-col min-h-screen">
            <div className="flex-1">{children}</div>
            <Footer />
          </div>

          <FloatingPlayer />
        </MusicProvider>

        <style>{`
          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}</style>
      </body>
    </html>
  )
}
