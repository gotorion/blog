# 李俊辉的个人网站

使用 Next.js App Router、React、Tailwind CSS 和 Markdown，在构建时导出静态页面，全站中文。视觉沿用 Tailwind Next.js Starter Blog 模板，支持深浅色主题。Cloudflare Pages 使用 `npm run build`，发布目录为 `dist/`。

## 本地开发

- `npm ci` 安装依赖。
- `npm run dev` 启动开发服务，默认端口 4321。
- `npm run build` 生成静态网站。
- `npm run preview` 在端口 4321 预览构建产物。

## 写文章

在 `src/content/blog/<slug>/index.md` 中填写标题、发布日期和正文。发布日期 `date` 使用带引号的 `YYYY-MM-DD` 格式，文章列表和 RSS 按发布日期从新到旧排列。文件夹名称对应文章 URL，没有标题的文章不会发布。图片放在同一目录，用相对路径引用。

```markdown
---
title: 我的第一篇文章
date: "2026-12-11"
tags: ["阅读", "随笔"]
---

正文从这里开始。
```

`tags` 可选。保存文章后，刷新本地博客列表即可打开新标签；生产构建会为每个标签生成归档页。

路由在 `src/app/`，组件在 `src/components/`，关于页正文在 `src/content/pages/about.md`，主题变量与排版在 `src/styles/global.css`。

## Cloudflare Pages 和 Google Search Console

Cloudflare Pages 的构建命令填 `npm run build`，输出目录填 `dist`。在 Search Console 添加网址前缀资源 `https://lijunhui.me/`，选择 HTML 标记验证，将标记的 content 值填到 Pages 构建环境变量 `GOOGLE_SITE_VERIFICATION`。重新构建部署后点击验证，再提交 `https://lijunhui.me/sitemap.xml`。如果选择网域资源，请使用 Google 提供的 DNS TXT 记录验证。
