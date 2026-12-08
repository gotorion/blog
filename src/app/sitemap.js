import { getPosts } from "../lib/content";
import { site } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  return ["/", "/about/", "/blog/", ...getPosts().map((p) => "/blog/" + p.id + "/")].map(
    (route) => ({ url: site + route }),
  );
}
