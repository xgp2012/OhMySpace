import RainBackground from '@/components/RainBackground'
import Header from '@/components/Header'
import ClockCard from '@/components/ClockCard'
import IpCard from '@/components/IpCard'
import CustomPlayer from '@/components/CustomPlayer'
import MusicInit from '@/components/MusicInit'
import PageTransition from '@/components/PageTransition'
import ThemeBlock from '@/components/ThemeBlock'
import SiteDashboard from '@/components/SiteDashboard'
import { getAllPosts } from '@/lib/posts'

const SONG_IDS = ['3381858432', '3396990498']

const FALLBACKS: Record<string, { name: string; artist: string; cover: string }> = {
  '3381858432': {
    name: '我本将心向明月(我本愿将心DJ版)',
    artist: '楚山 / DJ雨伞',
    cover: 'https://p1.music.126.net/Mmx9booRv-WU9ZmBOfK7Wg==/109951173218265492.jpg',
  },
  '3396990498': {
    name: '琵琶行DJ',
    artist: 'DJ大大怪 / 夭冷冷',
    cover: 'https://p2.music.126.net/3Yz2KM-5ExcnhSxtu0OO1g==/109951173443714049.jpg',
  },
}

async function fetchSongData(id: string) {
  const fallback = FALLBACKS[id]
  let data = {
    ...fallback,
    lyricText: '',
    audioUrl: `https://music.163.com/song/media/outer/url?id=${id}.mp3`,
  }

  try {
    const detailRes = await fetch(`https://music.163.com/api/song/detail?ids=[${id}]`)
    const detailJson = await detailRes.json()
    if (detailJson?.songs?.[0]) {
      const s = detailJson.songs[0]
      data.name = s.name
      data.artist = s.artists.map((a: any) => a.name).join(' / ')
      data.cover = s.album.picUrl || data.cover
    }
  } catch {}

  try {
    const lyricRes = await fetch(`https://music.163.com/api/song/lyric?id=${id}&lv=1&kv=1&tv=-1`)
    const lyricJson = await lyricRes.json()
    data.lyricText = lyricJson?.lrc?.lyric || ''
  } catch {}

  return data
}

export default async function HomePage() {
  const songDataList = await Promise.all(SONG_IDS.map(fetchSongData))
  const posts = getAllPosts()

  return (
    <PageTransition>
      <MusicInit songs={songDataList} />
      <RainBackground />

      <div className="fixed top-[-10%] left-[-5%] w-[350px] h-[350px] rounded-full bg-gradient-to-br from-[#4299ff]/12 to-[#7c4dff]/5 blur-[100px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-[#42a5f5]/10 to-[#4299ff]/3 blur-[120px] pointer-events-none z-0" />

      <main className="relative z-10 w-full max-w-[960px] px-6 py-8 max-sm:px-4 max-sm:py-6 flex flex-col gap-5 min-h-screen mx-auto">
        <Header />

        <div className="card text-center py-5">
          <p className="text-base font-medium tracking-[4px]" style={{ color: 'var(--text-secondary)' }}>
            ✦ 欢迎来到我的个人空间 ✦
          </p>
          <p className="text-xs mt-1 tracking-[1px]" style={{ color: 'var(--text-muted)' }}>
            心怀热爱 · 奔赴山海
          </p>
        </div>

        <div className="grid grid-cols-[280px_1fr] max-lg:grid-cols-[240px_1fr] max-sm:grid-cols-1 gap-5 items-start">
          <ProfileCard />

          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-2 max-sm:grid-cols-1 gap-5">
              <ClockCard />
              <IpCard />
            </div>
            <CustomPlayer />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <ThemeBlock />
          <SiteDashboard postCount={posts.length} />
        </div>
      </main>
    </PageTransition>
  )
}

function ProfileCard() {
  return (
    <div className="profile-card flex flex-col items-center gap-5 text-center">
      <div className="w-28 h-28 max-sm:w-24 max-sm:h-24 rounded-2xl bg-gradient-to-br from-[#4299ff] to-[#7c4dff] p-0.5">
        <div
          className="w-full h-full rounded-2xl flex items-center justify-center text-5xl max-sm:text-4xl"
          style={{ background: 'var(--bg-card-solid)' }}
        >
          👤
        </div>
      </div>
      <div>
        <h1 className="text-xl font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
          <span className="bg-gradient-to-r from-[#42a5f5] to-[#7c4dff] bg-clip-text text-transparent">
            你的名字
          </span>
        </h1>
        <p className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>全栈开发者</p>
      </div>
      <div className="w-10 h-[2px] rounded-full bg-gradient-to-r from-[#4299ff] to-[#7c4dff]" />
      <p className="text-[13px]" style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
        热爱开源与技术分享。<br />热衷于使用 React、Node.js、Python 构建优雅的数字产品。
      </p>
      <div className="flex flex-col gap-2.5 w-full mt-1">
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="profile-link">GitHub</a>
        <a href="mailto:hello@example.com" className="profile-link">邮件</a>
      </div>
    </div>
  )
}
