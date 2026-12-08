import Archive from "../../components/Archive";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("/blog/", "博客", "软件、阅读和投资笔记。");

export default function Blog() {
  return (
    <section>
      <h1 className="mb-8 text-3xl font-extrabold tracking-tight sm:text-4xl">博客</h1>
      <Archive />
    </section>
  );
}
