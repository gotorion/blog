import Link from "next/link";

export default function PostLayout({ children, frontmatter }) {
  const hasToc = frontmatter.headings.length > 1;
  return (
    <article className="mx-auto max-w-3xl">
      <header className="mb-10">
        <dl className="mb-6 space-y-1 text-sm text-[var(--muted)]">
          <div className="flex gap-4">
            <dt className="w-16 shrink-0">日期</dt>
            <dd>
              <time dateTime={frontmatter.day}>{frontmatter.day}</time>
            </dd>
          </div>
          <div className="flex gap-4">
            <dt className="w-16 shrink-0">作者</dt>
            <dd>李俊辉</dd>
          </div>
        </dl>
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[var(--fg)] sm:text-4xl md:text-5xl">
          {frontmatter.title}
        </h1>
      </header>

      {hasToc && (
        <details className="mb-8 rounded-lg border border-[var(--line)] px-4 py-3 md:hidden">
          <summary className="cursor-pointer text-sm font-semibold">目录</summary>
          <ol className="mt-3 space-y-2 border-l border-[var(--line)] pl-3 text-sm text-[var(--muted)]">
            {frontmatter.headings.map((h) => (
              <li key={h.slug} className={h.depth === 3 ? "pl-3" : undefined}>
                <a href={`#${h.slug}`}>{h.text}</a>
              </li>
            ))}
          </ol>
        </details>
      )}

      <div
        className={`grid grid-cols-1 gap-10 md:items-start ${
          hasToc ? "md:grid-cols-[minmax(0,1fr)_180px]" : ""
        }`}
      >
        <div>{children}</div>

        {hasToc && (
          <nav
            className="sticky top-24 hidden max-h-[calc(100vh-8rem)] overflow-y-auto text-sm md:block"
            aria-label="文章目录"
          >
            <p className="mb-3 font-semibold text-[var(--fg)]">目录</p>
            <ol className="space-y-2 border-l border-[var(--line)] pl-3 text-[var(--muted)]">
              {frontmatter.headings.map((h) => (
                <li key={h.slug} className={h.depth === 3 ? "pl-3" : undefined}>
                  <a href={`#${h.slug}`} className="hover:text-[var(--fg)]">
                    {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>

      <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6">
        <Link href="/blog/" className="link text-sm">
          ← 返回博客
        </Link>
        <a href="#top" className="text-sm text-[var(--muted)] hover:text-[var(--fg)]">
          回到顶部 ↑
        </a>
      </footer>
    </article>
  );
}
