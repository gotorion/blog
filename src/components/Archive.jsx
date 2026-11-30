import { getPosts } from "../lib/content";
import { prefix } from "../lib/site";
export default function Archive({ lang, limit }) {
  const posts = getPosts(lang);
  return (
    <ul className="archive-list">
      {posts.slice(0, limit ?? posts.length).map((post) => (
        <li key={post.id}>
          <time dateTime={post.day}>{post.day}</time>
          <a href={prefix(lang) + "/blog/" + post.id + "/"}>
            {post.data.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
