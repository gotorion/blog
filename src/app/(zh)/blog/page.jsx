import Archive from "../../../components/Archive";
import { pageMetadata } from "../../../lib/site";
export const metadata = pageMetadata(
  "zh-CN",
  "/blog/",
  "博客",
  "软件、阅读和投资笔记。",
);
export default function Blog() {
  return (
    <section className="blog-index">
      <h1>博客</h1>
      <Archive lang="zh-CN" />
    </section>
  );
}
