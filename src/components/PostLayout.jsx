import Link from "next/link";
import TagLinks from "./TagLinks";

export default function PostLayout({ children, frontmatter }) {
  return (
    <article>
      <header className="mb-9">
        <p className="mb-4 font-mono text-[11px] tracking-widest text-muted uppercase">
          <time dateTime={frontmatter.day}>{frontmatter.day}</time>
          <span className="mx-2" aria-hidden="true">·</span>
          李俊辉
        </p>
        <h1 className="text-3xl leading-tight tracking-tight sm:text-4xl">
          {frontmatter.title}
        </h1>
        {frontmatter.tags.length > 0 && (
          <div className="mt-4">
            <TagLinks tags={frontmatter.tags.map((tag) => [tag])} />
          </div>
        )}
        {frontmatter.headings.length > 1 && (
          <details className="group mt-6 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm md:hidden">
            <summary className="cursor-pointer list-none font-medium">
              <span className="flex items-center justify-between gap-4">
                目录
                <span className="text-muted motion-safe:transition-transform group-open:rotate-180" aria-hidden="true">
                  ⌄
                </span>
              </span>
            </summary>
            <ol className="mt-2 flex flex-col gap-1.5 pb-2 text-muted">
              {frontmatter.headings.map((h) => (
                <li key={h.slug} className={h.depth === 3 ? "pl-4" : undefined}>
                  <a href={`#${h.slug}`}>{h.text}</a>
                </li>
              ))}
            </ol>
          </details>
        )}
      </header>

      <div className="prose max-w-none dark:prose-invert prose-headings:scroll-mt-20" dangerouslySetInnerHTML={{ __html: frontmatter.html }} />

      <footer className="mt-14 flex items-center justify-between gap-4 border-t border-line pt-6 text-sm">
        <Link href="/blog/" className="text-accent underline underline-offset-4">
          ← 返回博客
        </Link>
        <a href="#top" className="text-muted hover:text-fg">
          回到顶部 ↑
        </a>
      </footer>
    </article>
  );
}
