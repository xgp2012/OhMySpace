import { notFound } from 'next/navigation'
import Link from 'next/link'
import ThemeToggle from '@/components/ThemeToggle'
import PageTransition from '@/components/PageTransition'
import { getPostBySlug, getAllPosts } from '@/lib/posts'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) notFound()

  return (
    <PageTransition>
    <div className="max-w-3xl mx-auto px-5 py-10">
      <div className="flex items-center justify-between mb-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm transition-colors"
          style={{ color: 'var(--text-secondary)' }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
          返回博客
        </Link>
        <ThemeToggle />
      </div>

      <article>
        <header className="mb-8">
          <h1 className="text-2xl font-bold mb-2 bg-gradient-to-r from-[#42a5f5] to-[#7c4dff] bg-clip-text text-transparent">
            {post.meta.title}
          </h1>
          <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--text-muted)' }}>
            <time>
              {new Date(post.meta.date).toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            {post.meta.tags.length > 0 && (
              <div className="flex gap-1.5">
                {post.meta.tags.map((tag: string) => (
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
        </header>

        <div
          className="p-6 rounded-2xl prose prose-sm max-w-none"
          style={{
            background: 'var(--bg-card)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid var(--border-color)',
            boxShadow: 'var(--card-shadow), 0 1px 0 var(--inset-top) inset, 0 -1px 0 var(--inset-bottom) inset',
          }}
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw]}
            components={{
              h1: ({ children }) => <h1 style={{ fontSize: '1.5rem', fontWeight: 600, marginTop: '1.5em', marginBottom: '0.5em', color: 'var(--text-primary)' }}>{children}</h1>,
              h2: ({ children }) => <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginTop: '1.5em', marginBottom: '0.5em', color: 'var(--text-primary)' }}>{children}</h2>,
              h3: ({ children }) => <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginTop: '1.5em', marginBottom: '0.5em', color: 'var(--text-primary)' }}>{children}</h3>,
              p: ({ children }) => <p style={{ marginBottom: '1em', lineHeight: 1.8, color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>{children}</p>,
              a: ({ href, children }) => <a href={href} style={{ color: '#42a5f5', textDecoration: 'underline', textUnderlineOffset: 2 }}>{children}</a>,
              ul: ({ children }) => <ul style={{ marginBottom: '1em', paddingLeft: '1.5em', color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: 1.8 }}>{children}</ul>,
              ol: ({ children }) => <ol style={{ marginBottom: '1em', paddingLeft: '1.5em', color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: 1.8 }}>{children}</ol>,
              li: ({ children }) => <li style={{ marginBottom: '0.25em' }}>{children}</li>,
              code: ({ className, children, ...props }) => {
                const isInline = !className
                if (isInline) {
                  return <code style={{ background: 'rgba(66,165,245,0.08)', padding: '0.15em 0.4em', borderRadius: 4, fontSize: '0.875em', color: '#7c9dff' }}>{children}</code>
                }
                return <pre style={{ background: 'var(--post-code-bg)', padding: '1rem', borderRadius: 12, overflowX: 'auto', marginBottom: '1em', border: '1px solid var(--border-color)' }}><code className={className} style={{ background: 'none', padding: 0, color: 'inherit' }} {...props}>{children}</code></pre>
              },
              blockquote: ({ children }) => <blockquote style={{ borderLeft: '3px solid #42a5f5', paddingLeft: '1em', marginBottom: '1em', color: 'var(--text-muted)', fontStyle: 'italic' }}>{children}</blockquote>,
              hr: () => <hr style={{ border: 'none', height: 1, background: 'var(--border-color)', margin: '2em 0' }} />,
              img: ({ src, alt }) => <img src={src} alt={alt} style={{ maxWidth: '100%', borderRadius: 12, margin: '1em 0' }} />,
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>
      </article>
    </div>
    </PageTransition>
  )
}
