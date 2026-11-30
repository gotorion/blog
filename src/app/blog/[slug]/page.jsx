import { notFound } from "next/navigation";
import path from "node:path";
import { blogRoot, getPosts, renderMarkdown } from "../../../lib/content";
export const dynamicParams = false;
export function generateStaticParams() {
  return getPosts().map(({ id: slug }) => ({ slug }));
}
async function lookup(params) {
  const { slug } = await params;
  return getPosts().find((post) => post.id === slug) ?? notFound();
}
export async function generateMetadata({ params }) {
  const { id, data } = await lookup(params);
  return {
    title: data.title,
    alternates: { canonical: `/blog/${id}/` },
    openGraph: { type: "article", title: data.title },
  };
}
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
export default async function Post({ params }) {
  const {
    id,
    content,
    data: { title },
  } = await lookup(params);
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
              <summary>目录</summary>
              <TableOfContents headings={tocItems} />
            </details>
          )}

          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />

          {showToc && (
            <aside className="post-aside">
              <nav className="post-toc" aria-label="文章目录">
                <p className="post-toc-title">目录</p>
                <TableOfContents headings={tocItems} />
              </nav>
            </aside>
          )}
        </div>

        <footer className="post-footer">
          <a className="back-link" href={`/blog/`}>
            ← 返回博客
          </a>
        </footer>
      </article>
    </>
  );
}
