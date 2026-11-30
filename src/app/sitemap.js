import { getPosts } from "../lib/content";
import { site, prefix } from "../lib/site";
export const dynamic = "force-static";
export default function sitemap() {
  return ["zh-CN", "en"].flatMap((lang) =>
    [
      "/",
      "/about/",
      "/blog/",
      ...getPosts(lang).map((p) => "/blog/" + p.id + "/"),
    ].map((route) => ({ url: site + prefix(lang) + route })),
  );
}
