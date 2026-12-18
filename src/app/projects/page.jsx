import { getPage, renderMarkdown } from "../../lib/content";
import { pageMetadata } from "../../lib/site";

const entry = getPage("projects");

export const metadata = pageMetadata(
  "/projects/",
  entry.data.title || "项目",
  entry.data.description || "李俊辉做过的项目。",
);

export default async function Projects() {
  const { html } = await renderMarkdown(entry.content);

  return (
    <article>
      <h1 className="mb-6 text-3xl tracking-tight sm:text-4xl">
        {entry.data.title || "项目"}
      </h1>
      <div
        className="prose max-w-none dark:prose-invert prose-headings:scroll-mt-20 prose-a:font-normal prose-a:text-accent prose-a:underline prose-a:underline-offset-4 prose-a:hover:text-fg"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </article>
  );
}
