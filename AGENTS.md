# OhMySpace AGENTS.md

## Commands

```bash
npm run dev      # dev server → localhost:3000
npm run build    # production build (必跑验证)
npm run start    # start production server
npm run editor   # standalone GUI editor → http://localhost:4000
```

## Architecture

- **Next.js 15 App Router**, React 19, Tailwind CSS 3, framer-motion
- **No Vercel dependencies** — zero `@vercel/*` packages. Multi-platform: Docker (`output: standalone` via `NEXT_OUTPUT_STANDALONE=true`), static export (`NEXT_PUBLIC_STATIC_EXPORT=true`), or Vercel (native)
- **Theme**: CSS variables on `:root` (ohmyspace-dark), `[data-theme="ohmyspace-light"]`, `[data-theme="metro"]` (metro-dark), `[data-theme="metro-light"]` on `<html>`. Tailwind `darkMode: 'class'` — `.dark` class is synced with `data-theme` via inline script + `applyTheme()`. Use `style={{ color: 'var(--text-*)' }}` in components.
- **Theme system** (`lib/theme.ts`): supports 4 themes: ohmyspace-dark/light, metro-dark/light. `useTheme()` returns `{ theme, family, mode, isDark, isMetro, setTheme, toggleMode, setFamily, cycleTheme }`. Stored in `localStorage('ohmyspace-theme')`.

## Music State

- **`lib/MusicContext.tsx`** — shared `MusicProvider` wraps layout, owns the `<audio>` element. Both `CustomPlayer` (home page card) and `FloatingPlayer` (global draggable) consume it via `useMusic()`.
- Songs are fetched in **server component** `app/page.tsx` → passed to client via `<MusicInit songs={...} />` → don't create API routes for this.
- `FloatingPlayer` auto-hides on `/` (home page), shows on subpages.

## Blog

- `.md` files in `content/posts/`, parsed by `gray-matter` + `fs` in `lib/posts.ts`
- Rendered via `react-markdown` + `remark-gfm` + `rehype-raw`
- Styling uses CSS variables (not `@tailwindcss/typography`)
- `getAllPosts()` and `getPostBySlug(slug)` are sync filesystem reads — only work server-side

## CSS Conventions

- Glassmorphism cards: class `card` (defined in `app/globals.css`) — uses CSS variable theming
- Profile card: class `profile-card` with gradient border via `::before` pseudo-element
- Nav links: class `nav-link`, active state via `active` class
- Blog cards on list page: class `blog-card`

## Component Patterns

- **Client components** that need theme: import `useTheme` from `@/lib/theme` — provides `{ theme, family, mode, isDark, isMetro, setTheme, toggleMode, setFamily, cycleTheme }`. Theme is persisted to `localStorage('ohmyspace-theme')`.
- **Global effects** (ClickEffect, WindyGrass, FloatingPlayer, BackgroundImage, ThemeSelector) are mounted once in `app/layout.tsx`
- **SearchBar** is placed in `app/blog/page.tsx` (blog list), not on the home page. It receives `posts` from `getAllPosts()`.
- **PageTransition** wraps page content for framer-motion entrance animation

## Key Files

| File | Purpose |
|------|---------|
| `app/layout.tsx` | Root layout + MusicProvider + global effects + background layer |
| `app/page.tsx` | Home page server component (fetches songs, reads posts) |
| `lib/MusicContext.tsx` | Shared music state + audio element |
| `lib/theme.ts` | `useTheme()` hook |
| `lib/posts.ts` | Blog post filesystem reader |
| `app/globals.css` | CSS variables (dark/light) + card class utilities |
| `next.config.ts` | `standalone` / `unoptimized` via env vars |
| `config/site.json` | Central site config (song IDs, author, links, bgApi) |
| `lib/background.ts` | Background image state + `fetchRandomBg()` via Image element |
| `tools/editor/server.mjs` | Standalone local GUI editor (port 4000) |

## Constraints

- `app/globals.css` uses `@tailwind base/components/utilities` (TC3, not v4)
- Console logs in components are intentional fallback logging, not debug cruft
- No test runner is configured; no CI workflow exists
