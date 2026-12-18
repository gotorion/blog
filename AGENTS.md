# AGENTS.md

## 项目

李俊辉（lijunhui.me）：中文个人站点。Next.js App Router（静态导出）+ React + Markdown + Tailwind CSS v4，部署于 Cloudflare Pages。视觉沿用 Tailwind Next.js Starter Blog 模板：顶栏、列表、居中的文章排版、深浅色主题。

## 命令

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 本地开发 |
| `npm run build` | 构建到 `dist/`（改动后用于验证） |
| `npm run preview` | 预览生产构建 |

无 lint / test 脚本，不要杜撰。

## 结构

```
next.config.mjs          output: "export"、distDir: "dist"、trailingSlash
postcss.config.mjs       @tailwindcss/postcss
src/
  app/                   路由：首页、blog、blog/[slug]、tags/[tag]
  app/global-not-found   全站 404
  app/sitemap.js         全站路由的 sitemap
  content/blog/<slug>/index.md      文章；文件夹名即 URL slug，图片放同目录
  content/updates/*.md              近况更新；date 可用 frontmatter 或文件名 YYYY-MM-DD，title 可选
  content/pages/home.md             首页正文
  content/pages/projects.md         项目页正文
  components/            Shell（外壳、顶栏、页脚）、NavLinks、PostLayout + Post（文章页）、ReadingProgress、Card + Archive（列表）、ThemeProvider + ThemeSwitch（深浅色）
  lib/content.js         Markdown 读取、frontmatter 解析、图片压缩、标题锚点
  lib/site.js            site / pageMetadata
  styles/global.css      Tailwind 入口、主题变量、typography 覆盖
```

## 内容规范

- 每篇文章是独立文件夹：`src/content/blog/<slug>/index.md`。frontmatter 写 `title`，可选 `summary` 作列表摘要，或用 `tags: ["投资", "阅读"]` 添加标签，其后为 Markdown 正文。标签名用于生成 URL，避免使用斜杠、反斜杠或百分号。文件夹名用小写英文短横线（如 `why-i-started-blogging-again/`）；重命名会改变 URL 并留下旧链接失效。
- 文章图片直接放进该文章的文件夹，正文用相对路径引用（`![说明](./figure.png)`），构建时自动压缩为 webp。不把图片放 `public/`。
- 有标题的文章须在 frontmatter 中填写发布日期，例如 `date: "2026-12-11"`。没有标题的文章不进入首页与构建。
- 正文用中文，标题简洁。

## 代码规范

- 布局用 Tailwind 工具类写在组件里；`global.css` 只放 Tailwind 入口、主题变量和 typography 覆盖，不写组件样式。
- 颜色一律用 `global.css` 里的 `--bg` / `--fg` / `--muted` / `--line` / `--surface` / `--accent` 变量（深浅两套），不写死色值。
- 需要客户端的组件加 `"use client"`：目前只有 `NavLinks`（当前路由高亮）、`ThemeSwitch`、`ThemeProvider`、`ReadingProgress`。
- 站内链接直接写根路径（如 `/blog/`），不需要语言前缀。
- 界面语言为中文（`<html lang="zh-CN">`）。
- 正文排版走 `@tailwindcss/typography` 的 `.prose`，覆盖通过 `--tw-prose-*` 变量做。
- 深浅色由 `next-themes` 切换 `.dark` 类，`@custom-variant dark` 已注册。
- 动效只保留淡入、悬浮变色和阅读进度条，必须尊重 `prefers-reduced-motion`。
- 响应式断点沿用 Tailwind 的 sm / md 前缀，窄屏优先。

## 改哪里

- 顶栏、站点名、社交链接与图标、页脚：`src/components/Shell.jsx`（图标来自 `simple-icons`）。
- 首页最近文章：`src/app/page.jsx`。
- 博客列表与卡片：`src/components/Archive.jsx`、`src/components/Card.jsx`。
- 文章页结构与目录：`src/components/PostLayout.jsx`；阅读进度条在 `ReadingProgress.jsx`。
- 主题色与排版令牌：`src/styles/global.css`。
- 站点地址：`src/lib/site.js`；导出配置：`next.config.mjs`。

## 禁止

- 不提交 `dist/`、`.next/`、`.wrangler/`、`.taste-skill/`、`node_modules/`。
- 正文与界面使用寒蝉活宋体，系统宋体作回退，代码使用系统等宽字体。默认字体栈在 `global.css` 的 `@theme` 中配置。[ZeoSeven Fonts 的网页字体分片](https://fonts.zeoseven.com/items/875/) 与许可证随站点托管于 `public/fonts/chill-huo-song/`。
- 不把生成产物当作源码编辑。

## 部署

`npm run build` 输出 `dist/`，由 Cloudflare Pages 托管：<https://lijunhui.me/>。

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
