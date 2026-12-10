import path from "node:path";
import { blogRoot, renderMarkdown } from "../lib/content";
import PostLayout from "./PostLayout";
import ReadingProgress from "./ReadingProgress";

export default async function Post({ post }) {
  const {
    id,
    day,
    content,
    tags,
    data: { title },
  } = post;
  const { html, headings } = await renderMarkdown(content, path.join(blogRoot, id));

  return (
    <>
      <ReadingProgress />
      <PostLayout frontmatter={{ title, day, headings, html, tags }} />
    </>
  );
}
