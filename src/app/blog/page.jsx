import Archive from "../../components/Archive";
import TagLinks from "../../components/TagLinks";
import { getPosts, getTags } from "../../lib/content";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("/blog/", "博客", "软件、阅读和投资笔记。");

export default function Blog() {
  const posts = getPosts();

  return (
    <section>
      <h1 className="mb-6 text-3xl tracking-tight sm:text-4xl">博客</h1>
      <TagLinks tags={getTags(posts)} />
      <div className="mt-4">
        <Archive posts={posts} />
      </div>
    </section>
  );
}
