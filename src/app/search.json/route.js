import { getPosts, renderMarkdown } from "../../lib/content";

export const dynamic = "force-static";

export async function GET() {
  const entries = await Promise.all(getPosts().map(async ({ id, data, day, tags, content }) => {
    const { html } = await renderMarkdown(content);
    const text = html
      .replace(/<\/?(?:em|strong|a|code|del)\b[^>]*>/gi, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/&(?:lt|gt|amp|quot|#39);/g, (entity) =>
        ({ "&lt;": "<", "&gt;": ">", "&amp;": "&", "&quot;": '"', "&#39;": "'" })[entity])
      .replace(/\s+/g, " ")
      .trim();
    return { url: `/blog/${encodeURIComponent(id)}/`, title: data.title, day, tags, text };
  }));
  return Response.json(entries);
}
