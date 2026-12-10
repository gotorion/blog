import Link from "next/link";
import MobileContents from "./MobileContents";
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
          <MobileContents headings={frontmatter.headings} />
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
