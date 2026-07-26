import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export interface PostMeta {
  slug: string
  title: string
  description?: string
  date: string
  tags: string[]
  draft: boolean
}

const postsDir = path.join(process.cwd(), 'content', 'posts')

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDir)) return []
  const files = fs.readdirSync(postsDir)
  const posts = files
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const raw = fs.readFileSync(path.join(postsDir, f), 'utf-8')
      const { data } = matter(raw)
      return {
        slug: f.replace(/\.md$/, ''),
        title: data.title || '',
        description: data.description || '',
        date: data.date ? new Date(data.date).toISOString() : '',
        tags: data.tags || [],
        draft: data.draft || false,
      } as PostMeta
    })
    .filter((p) => !p.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  return posts
}

export function getPostBySlug(slug: string): { content: string; meta: PostMeta } | null {
  const filePath = path.join(postsDir, `${slug}.md`)
  if (!fs.existsSync(filePath)) return null
  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)
  return {
    content,
    meta: {
      slug,
      title: data.title || '',
      description: data.description || '',
      date: data.date ? new Date(data.date).toISOString() : '',
      tags: data.tags || [],
      draft: data.draft || false,
    },
  }
}

export function getAllTags(): string[] {
  const posts = getAllPosts()
  const tagSet = new Set<string>()
  posts.forEach((p) => p.tags.forEach((t) => tagSet.add(t)))
  return Array.from(tagSet)
}
