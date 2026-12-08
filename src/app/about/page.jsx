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
    <article className="mx-auto max-w-3xl">
      <h1 className="mb-8 text-3xl font-extrabold tracking-tight sm:text-4xl">
        {entry.data.title}
      </h1>
      <div
        className="prose"
        dangerouslySetInnerHTML={{ __html: (await renderMarkdown(entry.content)).html }}
      />
    </article>
  );
}
