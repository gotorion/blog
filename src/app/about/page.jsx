import { getAbout, renderMarkdown } from "../../lib/content";
import { pageMetadata } from "../../lib/site";

const entry = getAbout();

export const metadata = pageMetadata(
  "/about/",
  entry.data.title,
  entry.data.description,
);

export default async function About() {
  return (
    <article>
      <h1 className="mb-8 text-3xl tracking-tight sm:text-4xl">{entry.data.title}</h1>
      <div
        className="prose max-w-none dark:prose-invert prose-headings:scroll-mt-20"
        dangerouslySetInnerHTML={{ __html: (await renderMarkdown(entry.content)).html }}
      />
    </article>
  );
}
