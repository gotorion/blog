import { getAbout, renderMarkdown } from "../../../lib/content";
import { pageMetadata } from "../../../lib/site";
const entry = getAbout("en");
export const metadata = pageMetadata(
  "en",
  "/about/",
  entry.data.title,
  entry.data.description,
);
export default async function About() {
  return (
    <section className="page">
      <h1>{entry.data.title}</h1>
      <div
        className="prose"
        dangerouslySetInnerHTML={{
          __html: (await renderMarkdown(entry.content)).html,
        }}
      />
    </section>
  );
}
