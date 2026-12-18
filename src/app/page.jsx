import { getPage, renderMarkdown } from "../lib/content";
import { pageMetadata } from "../lib/site";

const entry = getPage("home");

export const metadata = pageMetadata(
  "/",
  "李俊辉",
  entry.data.description,
);

export default async function Home() {
  const { html } = await renderMarkdown(entry.content);

  return (
    <section id="about" className="scroll-mt-10">
      <div
        className="prose max-w-none dark:prose-invert prose-headings:scroll-mt-20 prose-a:font-normal prose-a:text-accent prose-a:underline prose-a:underline-offset-4 prose-a:hover:text-fg"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  );
}
