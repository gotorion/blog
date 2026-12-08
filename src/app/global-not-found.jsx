import "../styles/global.css";

export const metadata = { title: "404 · lijunhui.me", robots: { index: false } };

export default function NotFound() {
  return (
    <html lang="zh-CN">
      <body>
        <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4 sm:px-6">
          <p className="text-sm font-semibold text-[var(--muted)]">404</p>
          <h1 className="mt-2 mb-4 text-4xl font-extrabold tracking-tight">
            页面不存在
          </h1>
          <p className="mb-8 text-[var(--muted)]">这一页没有内容，或者已经搬走了。</p>
          <p className="text-sm">
            <a className="link" href="/">
              返回首页
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
