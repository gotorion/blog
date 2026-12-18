import { getPosts, getTags } from "../lib/content";
import { site, tagUrl } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  const posts = getPosts();
  return [
    "/", "/updates/", "/projects/", "/blog/", "/privacy/",
    ...posts.map((post) => "/blog/" + post.id + "/"),
    ...getTags(posts).map(([tag]) => tagUrl(tag)),
  ].map((route) => ({ url: site + route }));
}
