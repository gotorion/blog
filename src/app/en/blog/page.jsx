import Archive from "../../../components/Archive";
import { pageMetadata } from "../../../lib/site";
export const metadata = pageMetadata(
  "en",
  "/blog/",
  "Blog",
  "Notes on software, reading and investing.",
);
export default function Blog() {
  return (
    <section className="blog-index">
      <h1>Blog</h1>
      <Archive lang="en" />
    </section>
  );
}
