import Card from "./Card";
import { getPosts } from "../lib/content";

export default function Archive({ limit }) {
  const posts = getPosts();
  return (
    <ul className="flex flex-col">
      {posts.slice(0, limit ?? posts.length).map((post) => (
        <Card key={post.id} post={post} />
      ))}
    </ul>
  );
}
