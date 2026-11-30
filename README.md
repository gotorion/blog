# 李俊辉的个人网站

使用 Next.js App Router、React 和原生 CSS，在构建时将 Markdown 导出为静态页面。Cloudflare Pages 使用 `npm run build`，发布目录为 `dist/`。

## 本地开发

- `npm ci` 安装依赖。
- `npm run dev` 启动开发服务，默认端口 4321。
- `npm run build` 生成静态网站。
- `npm run preview` 在端口 4321 预览构建产物。

## 写文章

在 `src/content/blog/<slug>/index.md` 中填写标题和正文。文件夹名称对应文章 URL，没有标题的文章不会发布。图片放在同一目录，用相对路径引用。

```markdown
---
title: 我的第一篇文章
---

正文从这里开始。
```

首页和其他路由在 `src/app/`，关于页正文在 `src/content/pages/about.md`，全站样式在 `src/styles/global.css`。
