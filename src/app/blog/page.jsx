import { getPosts } from "../../lib/content";
export const metadata = { title: "博客", alternates: { canonical: "/blog/" } };
export default function Archive() {
  const posts = getPosts();

  return (
    <section className="blog-index">
      <h1>博客</h1>
      {posts.length ? (
        <ul className="archive-list">
          {posts.map((post) => (
            <li key={post.id}>
              <time datetime={post.day}>{post.day}</time>
              <a href={`/blog/${post.id}/`}>{post.data.title}</a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-state">还没有文章。</p>
      )}
    </section>
  );
}
