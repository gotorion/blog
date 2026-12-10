import Link from "next/link";
import { notFound } from "next/navigation";
import Archive from "../../../components/Archive";
import { getPosts, getTags } from "../../../lib/content";
import { pageMetadata, tagUrl } from "../../../lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getTags(getPosts()).map(([tag]) => ({ tag }));
}

export async function generateMetadata({ params }) {
  const tag = decodeURIComponent((await params).tag);
  return pageMetadata(tagUrl(tag), tag, `李俊辉博客中标为「${tag}」的文章。`);
}

export default async function TagPage({ params }) {
  const tag = decodeURIComponent((await params).tag);
  const posts = getPosts().filter((post) => post.tags.includes(tag));
  if (!posts.length) notFound();

  return (
    <section>
      <Link href="/blog/" className="text-sm text-accent underline underline-offset-4">
        ← 全部文章
      </Link>
      <h1 className="mb-6 mt-3 text-3xl tracking-tight sm:text-4xl">{tag}</h1>
      <Archive posts={posts} />
    </section>
  );
}
