import Card from "./Card";

export default function Archive({ posts, titleLevel }) {
  return (
    <ul className="flex flex-col">
      {posts.map((post) => (
        <Card key={post.id} post={post} titleLevel={titleLevel} />
      ))}
    </ul>
  );
}
