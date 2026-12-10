import { getPosts } from "../../lib/content";
import { rssPath, site } from "../../lib/site";

export const dynamic = "force-static";

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function GET() {
  const items = getPosts().map(({ id, data, day, tags }) => {
    const url = escapeXml(`${site}/blog/${encodeURIComponent(id)}/`);
    const description = data.summary
      ? `<description>${escapeXml(data.summary)}</description>`
      : "";
    const categories = tags.map((tag) => `<category>${escapeXml(tag)}</category>`).join("");

    return `    <item>
      <title>${escapeXml(data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(day).toUTCString()}</pubDate>
      ${description}
      ${categories}
    </item>`;
  });

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>李俊辉的博客</title>
    <link>${site}/blog/</link>
    <description>软件、阅读和投资笔记。</description>
    <language>zh-CN</language>
    <atom:link href="${site}${rssPath}" rel="self" type="application/rss+xml" />
${items.join("\n")}
  </channel>
</rss>
`, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
