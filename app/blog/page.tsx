import Link from 'next/link'
import ThemeToggle from '@/components/ThemeToggle'
import PageTransition from '@/components/PageTransition'
import SearchBar from '@/components/SearchBar'
import { getAllPosts } from '@/lib/posts'

export default function BlogListPage() {
  const posts = getAllPosts()

  return (
    <PageTransition>
    <div className="max-w-4xl mx-auto px-5 py-10">
      <div className="flex items-center justify-between mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm transition-colors"
          style={{ color: 'var(--text-secondary)' }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
          返回首页
        </Link>
        <ThemeToggle />
      </div>

      <SearchBar posts={posts} />

      <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-[#42a5f5] to-[#7c4dff] bg-clip-text text-transparent">
        博客
      </h1>
      <p className="text-[13px] mb-8" style={{ color: 'var(--text-secondary)' }}>记录技术与生活</p>

      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="blog-card group"
          >
            <h2
              className="text-lg font-semibold mb-1.5 transition-colors group-hover:text-[#42a5f5]"
              style={{ color: 'var(--text-primary)' }}
            >
              {post.title}
            </h2>
            {post.description && (
              <p className="text-sm mb-2.5" style={{ color: 'var(--text-secondary)' }}>
                {post.description}
              </p>
            )}
            <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--text-muted)' }}>
              <time>
                {new Date(post.date).toLocaleDateString('zh-CN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              {post.tags.length > 0 && (
                <div className="flex gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(66,165,245,0.1)', color: '#42a5f5' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>

      {posts.length === 0 && (
        <p className="text-sm text-center py-20" style={{ color: 'var(--text-muted)' }}>暂无文章</p>
      )}
    </div>
    </PageTransition>
  )
}
