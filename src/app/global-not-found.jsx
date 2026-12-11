import "../styles/global.css";

export const metadata = { title: "404 · lijunhui.me", robots: { index: false } };

export default function NotFound() {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="stylesheet" href="/fonts/chill-huo-song/font.css" />
      </head>
      <body className="bg-bg text-fg">
        <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4 sm:px-6">
          <p className="text-[11px] tracking-widest text-muted uppercase">404</p>
          <h1 className="mt-3 mb-3 text-4xl tracking-tight">页面不存在</h1>
          <p className="mb-8 text-muted">这一页没有内容，或者已经搬走了。</p>
          <p className="text-sm">
            <a className="text-accent underline underline-offset-4" href="/">
              返回首页
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
