import "../styles/global.css";

export const metadata = { title: "404 · lijunhui.me", robots: { index: false } };

export default function NotFound() {
  return (
    <html lang="zh-CN"><body><main className="container site-main">
      <section className="page not-found">
        <p>404</p>
        <h1>页面不存在</h1>
        <p lang="en">Page not found.</p>
        <a href="/">返回首页</a> · <a href="/en/" lang="en">English home</a>
      </section>
    </main></body></html>
  );
}
