import { getPage, renderMarkdown } from "../../lib/content";
import { pageMetadata } from "../../lib/site";

const { data, content } = getPage("privacy");

export const metadata = pageMetadata("/privacy/", data.title, data.description);

export default async function Privacy() {
  const { html } = await renderMarkdown(content);
  return (
    <article className="prose max-w-none dark:prose-invert prose-headings:scroll-mt-20">
      <h1>{data.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
