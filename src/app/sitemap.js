import { getPosts } from "../lib/content";
export const dynamic = "force-static";
export default function sitemap() {
  return [
    "/",
    "/about/",
    "/blog/",
    ...getPosts().map((p) => `/blog/${p.id}/`),
  ].map((path) => ({ url: "https://lijunhui.me" + path }));
}
