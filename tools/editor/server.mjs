import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PUBLIC = path.join(__dirname, 'public')
const HTML_FILE = path.join(__dirname, 'index.html')

let projectPath = ''
const PROJECT_FILE = path.join(__dirname, '.project')

if (fs.existsSync(PROJECT_FILE)) {
  projectPath = fs.readFileSync(PROJECT_FILE, 'utf-8').trim()
  if (projectPath && !fs.existsSync(projectPath)) projectPath = ''
}

function sendJSON(res, data, status = 200) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
  res.end(JSON.stringify(data))
}

function sendError(res, msg, status = 400) {
  sendJSON(res, { error: msg }, status)
}

function ensureProject(res) {
  if (!projectPath) { sendError(res, 'no project selected', 400); return false }
  return true
}

function readJSON(p) {
  try { return JSON.parse(fs.readFileSync(p, 'utf-8')) }
  catch { return null }
}

function writeJSON(p, data) {
  fs.writeFileSync(p, JSON.stringify(data, null, 2), 'utf-8')
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)
  const method = req.method
  let body = ''
  req.on('data', (c) => (body += c))
  req.on('end', () => {
    ;(async () => {
      try {
        // Serve the editor page
        if (url.pathname === '/' || url.pathname === '/index.html') {
          const html = fs.readFileSync(HTML_FILE, 'utf-8')
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
          res.end(html)
          return
        }

        // Serve static files from public/
        const staticPath = path.join(PUBLIC, url.pathname)
        if (url.pathname.startsWith('/') && fs.existsSync(staticPath) && fs.statSync(staticPath).isFile()) {
          const ext = path.extname(staticPath)
          res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' })
          res.end(fs.readFileSync(staticPath))
          return
        }

        // API: open project
        if (url.pathname === '/api/open' && method === 'POST') {
          const { dir } = JSON.parse(body || '{}')
          if (!dir || !fs.existsSync(dir)) return sendError(res, 'directory not found')
          projectPath = path.resolve(dir)
          fs.writeFileSync(PROJECT_FILE, projectPath, 'utf-8')
          return sendJSON(res, { path: projectPath })
        }

        // API: get project info
        if (url.pathname === '/api/project' && method === 'GET') {
          if (!ensureProject(res)) return
          const postsDir = path.join(projectPath, 'content', 'posts')
          let postCount = 0
          if (fs.existsSync(postsDir)) {
            postCount = fs.readdirSync(postsDir).filter((f) => f.endsWith('.md')).length
          }
          return sendJSON(res, { path: projectPath, postCount })
        }

        // API: read config
        if (url.pathname === '/api/config' && method === 'GET') {
          if (!ensureProject(res)) return
          const cfgPath = path.join(projectPath, 'config', 'site.json')
          const cfg = readJSON(cfgPath) || {}
          return sendJSON(res, cfg)
        }

        // API: write config
        if (url.pathname === '/api/config' && method === 'PUT') {
          if (!ensureProject(res)) return
          const data = JSON.parse(body || '{}')
          const cfgPath = path.join(projectPath, 'config', 'site.json')
          fs.mkdirSync(path.dirname(cfgPath), { recursive: true })
          writeJSON(cfgPath, data)
          return sendJSON(res, { success: true })
        }

        // API: list posts
        if (url.pathname === '/api/posts' && method === 'GET') {
          if (!ensureProject(res)) return
          const postsDir = path.join(projectPath, 'content', 'posts')
          if (!fs.existsSync(postsDir)) return sendJSON(res, { posts: [] })
          const posts = fs.readdirSync(postsDir)
            .filter((f) => f.endsWith('.md'))
            .map((f) => {
              const raw = fs.readFileSync(path.join(postsDir, f), 'utf-8')
              const { data } = matter(raw)
              return {
                slug: f.replace(/\.md$/, ''),
                title: data.title || '',
                date: data.date ? new Date(data.date).toISOString().slice(0, 10) : '',
              }
            })
            .sort((a, b) => b.date.localeCompare(a.date))
          return sendJSON(res, { posts })
        }

        // API: get single post
        const postMatch = url.pathname.match(/^\/api\/posts\/([^/]+)$/)
        if (postMatch && method === 'GET') {
          if (!ensureProject(res)) return
          const slug = postMatch[1]
          const filePath = path.join(projectPath, 'content', 'posts', `${slug}.md`)
          if (!fs.existsSync(filePath)) return sendError(res, 'not found', 404)
          const raw = fs.readFileSync(filePath, 'utf-8')
          const { data, content } = matter(raw)
          const title = data.title || ''
          const date = data.date ? new Date(data.date).toISOString().slice(0, 10) : ''
          return sendJSON(res, { slug, title, date, content, raw })
        }

        // API: create/update post
        if (url.pathname === '/api/posts' && method === 'POST') {
          if (!ensureProject(res)) return
          const { slug, raw } = JSON.parse(body || '{}')
          if (!slug || !raw) return sendError(res, 'slug and raw required')
          const postsDir = path.join(projectPath, 'content', 'posts')
          fs.mkdirSync(postsDir, { recursive: true })
          fs.writeFileSync(path.join(postsDir, `${slug}.md`), raw, 'utf-8')
          return sendJSON(res, { success: true })
        }

        // API: delete post
        if (postMatch && method === 'DELETE') {
          if (!ensureProject(res)) return
          const slug = postMatch[1]
          const filePath = path.join(projectPath, 'content', 'posts', `${slug}.md`)
          if (fs.existsSync(filePath)) fs.unlinkSync(filePath)
          return sendJSON(res, { success: true })
        }

        sendError(res, 'not found', 404)
      } catch (e) {
        sendError(res, e.message, 500)
      }
    })()
  })
})

const PORT = parseInt(process.env.EDITOR_PORT || '4000', 10)
server.listen(PORT, () => {
  console.log(`\n  ✏️  OhMySpace Editor  ─  http://localhost:${PORT}\n`)
})
