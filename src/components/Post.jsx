import path from "node:path";
import { blogRoot, renderMarkdown } from "../lib/content";
import { prefix } from "../lib/site";
function TableOfContents({ headings }) {
  return (
    <ol className="post-toc-list">
      {headings.map((h) => (
        <li key={h.slug} className={h.depth === 3 ? "is-sub" : undefined}>
          <a href={`#${h.slug}`}>{h.text}</a>
        </li>
      ))}
    </ol>
  );
}
export default async function Post({ post, lang }) {
  const {
    id,
    content,
    data: { title },
  } = post;
  const { html, headings: tocItems } = await renderMarkdown(
    content,
    path.join(blogRoot, id),
  );
  const showToc = tocItems.length >= 2;

  return (
    <>
      <div className="reading-progress" aria-hidden="true"></div>
      <article className="post">
        <header className="post-header">
          <h1>{title}</h1>
        </header>

        <div className="post-body">
          {showToc && (
            <details className="post-toc-mobile">
              <summary>{lang === "en" ? "Contents" : "目录"}</summary>
              <TableOfContents headings={tocItems} />
            </details>
          )}

          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />

          {showToc && (
            <aside className="post-aside">
              <nav
                className="post-toc"
                aria-label={lang === "en" ? "Contents" : "文章目录"}
              >
                <p className="post-toc-title">
                  {lang === "en" ? "Contents" : "目录"}
                </p>
                <TableOfContents headings={tocItems} />
              </nav>
            </aside>
          )}
        </div>

        <footer className="post-footer">
          <a className="back-link" href={prefix(lang) + "/blog/"}>
            {lang === "en" ? "← Back to blog" : "← 返回博客"}
          </a>
        </footer>
      </article>
    </>
  );
}
