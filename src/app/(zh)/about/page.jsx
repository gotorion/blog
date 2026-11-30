import { getAbout, renderMarkdown } from "../../../lib/content";
import { pageMetadata } from "../../../lib/site";
const entry = getAbout("zh-CN");
export const metadata = pageMetadata(
  "zh-CN",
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
