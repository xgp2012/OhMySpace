# OhMySpace

基于 **NextJS 15** + **React 19** + **Tailwind CSS 3** 构建的个人主页与博客系统。

## 特性

- **实时时钟** — 零漂移 `setTimeout` 秒级对齐
- **IP 地理位置** — 主备多 API 容错，展示 IP/地区/ISP/ASN
- **网易云音乐播放器** — 双曲切换、LRC 歌词同步滚动、渐变色进度条
- **浮动音乐播放器** — 全局可拖拽悬浮球，首页隐藏
- **雨滴背景** — 35 枚 CSS 动画雨滴
- **玻璃拟态 UI** — `backdrop-filter: blur(24px)` + 多层阴影 + 渐变边框
- **明暗主题** — 日夜切换 + 视觉动画圆盘，`localStorage` 持久化
- **博客系统** — Markdown 文件驱动，标签分类，全文搜索
- **点击涟漪效果** — Canvas 水波纹
- **风动草地** — 底部草动画
- **站点统计** — 文章数、访问量、建站天数
- **页面过渡动画** — framer-motion 入场
- **响应式布局** — 适配桌面端与移动端
- **多平台部署** — Docker / Cloudflare / Vercel / 静态平台

## 技术栈

| 类别 | 库 / 框架 |
|------|-----------|
| 框架 | [NextJS](https://nextjs.org) 15 (App Router) |
| UI 组件 | [React](https://react.dev) 19、[Tailwind CSS](https://tailwindcss.com) 3 |
| 动画 | [framer-motion](https://www.framer.com/motion) |
| 图标 | inline SVG |
| 字体 | 系统字体栈（SF Pro / Segoe UI / Roboto） |
| 部署 | `standalone` / `export` / Vercel / Cloudflare / Docker |

所有 UI 组件均为自定义实现，无第三方 UI 库依赖。零 `@vercel/*` 依赖。

## 快速开始

```bash
npm install
npm run dev       # 开发服务器 → http://localhost:3000
npm run build     # 构建 → .next/
npm run start     # 启动产物
```

## 博客写作

在 `content/posts/` 下创建 `.md` 文件：

```yaml
---
title: '文章标题'
description: '文章简介'
date: 2026-07-25
tags:
  - 标签1
  - 标签2
draft: false
---

正文内容 **Markdown** 格式。
```

## 首页配置

编辑 `app/page.tsx`：

- **个人信息** — 修改 `ProfileCard` 中的名称、头衔、简介
- **社交链接** — 修改 `profile-link` 的 `href` 和目标
- **网易云音乐** — 修改 `SONG_IDS` 数组中的歌曲 ID

## 项目结构

```
ohmyspace/
├── app/
│   ├── layout.tsx          # 根布局 + MusicProvider + 全局效果
│   ├── page.tsx            # 首页（服务端组件）
│   ├── globals.css         # Tailwind + CSS 变量 + 卡片样式
│   └── blog/
│       ├── page.tsx        # 博客列表（含搜索框）
│       └── [slug]/
│           └── page.tsx    # 博客详情
├── components/
│   ├── Header.tsx          # 导航栏（路由高亮）
│   ├── ThemeToggle.tsx     # 主题切换按钮
│   ├── ThemeBlock.tsx      # 日夜切换视觉块
│   ├── ClockCard.tsx       # 实时时钟
│   ├── RainBackground.tsx  # CSS 雨滴动画
│   ├── IpCard.tsx          # IP 地理位置
│   ├── CustomPlayer.tsx    # 音乐播放器
│   ├── FloatingPlayer.tsx  # 全局浮动播放器
│   ├── MusicInit.tsx       # 音乐数据初始化
│   ├── ClickEffect.tsx     # 点击涟漪
│   ├── WindyGrass.tsx      # 风动草地
│   ├── PageTransition.tsx  # 页面入场动画
│   ├── SearchBar.tsx       # 文章搜索
│   └── SiteDashboard.tsx   # 站点统计
├── content/posts/          # 博客 Markdown
├── lib/
│   ├── MusicContext.tsx    # 音乐状态共享
│   ├── posts.ts            # 博客文件读取
│   └── theme.ts            # 主题管理 hook
├── public/
├── next.config.ts          # standalone/export 多平台配置
├── Dockerfile              # 自托管部署
└── AGENTS.md               # AI 辅助开发说明
```

## 部署

### Docker

```bash
docker build -t ohmyspace .
docker run -p 3000:3000 ohmyspace
```

### Vercel

零配置，直接导入 Git 仓库即可。

### Cloudflare Pages / 静态平台

```bash
NEXT_PUBLIC_STATIC_EXPORT=true npm run build
```

输出 `out/` 目录，部署到任意静态托管平台。

### 自托管 Node 服务器

```bash
NEXT_OUTPUT_STANDALONE=true npm run build
node .next/standalone/server.js
```
