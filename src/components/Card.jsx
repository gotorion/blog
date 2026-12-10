import Link from "next/link";

export default function Card({ post, titleLevel: Title = "h2" }) {
  return (
    <li>
      <Link
        href={"/blog/" + post.id + "/"}
        className="group block rounded-xl px-3 py-3.5 -mx-3 hover:bg-surface"
      >
        <div className="flex items-baseline justify-between gap-4">
          <Title className="font-semibold text-lg leading-snug tracking-tight text-fg group-hover:text-accent">
            {post.data.title}
          </Title>
          <time
            dateTime={post.day}
            className="shrink-0 font-mono text-[11px] tracking-wide text-muted"
          >
            {post.day}
          </time>
        </div>
        {post.data.summary && (
          <p className="mt-1 text-sm text-muted">{post.data.summary}</p>
        )}
      </Link>
    </li>
  );
}
