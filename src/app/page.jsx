import { getPage, renderMarkdown } from "../lib/content";
import { pageMetadata } from "../lib/site";

const entry = getPage("home");

export const metadata = pageMetadata(
  "/",
  "李俊辉",
  entry.data.description,
);

export default async function Home() {
  return (
    <article>
      <div
        className="prose max-w-none dark:prose-invert prose-headings:scroll-mt-20"
        dangerouslySetInnerHTML={{ __html: (await renderMarkdown(entry.content)).html }}
      />
    </article>
  );
}
