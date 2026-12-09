import Link from "next/link";

export default function Card({ post }) {
  return (
    <li>
      <Link
        href={"/blog/" + post.id + "/"}
        className="group block rounded-xl px-3 py-3.5 -mx-3 hover:bg-surface"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-semibold text-lg leading-snug tracking-tight text-fg group-hover:text-accent">
            {post.data.title}
          </h2>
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
