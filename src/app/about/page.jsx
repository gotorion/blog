import { getAbout, renderMarkdown } from "../../lib/content";
const entry = getAbout();
export const metadata = { ...entry.data, alternates: { canonical: "/about/" } };
export default async function About() {
  return (
    <section className="page">
      <div className="page-kicker">{entry.data.title}</div>
      <div
        className="prose"
        dangerouslySetInnerHTML={{
          __html: (await renderMarkdown(entry.content)).html,
        }}
      />
    </section>
  );
}
