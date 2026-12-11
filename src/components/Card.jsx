import Link from "next/link";
import TagLinks from "./TagLinks";

export default function Card({ post, titleLevel: Title = "h2", compact = false }) {
  return (
    <li className="border-b border-line py-3 last:border-b-0">
      <Link
        href={"/blog/" + post.id + "/"}
        className="group -mx-3 block rounded-xl px-3 py-2 hover:bg-surface focus-visible:outline-2 focus-visible:outline-accent"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <Title className="font-semibold text-lg leading-snug tracking-tight text-fg group-hover:text-accent">
            {post.data.title}
          </Title>
          <time
            dateTime={post.day}
            className="shrink-0 text-[11px] tracking-wide text-muted"
          >
            {post.day}
          </time>
        </div>
        {!compact && post.data.summary && (
          <p className="mt-2 text-sm leading-relaxed text-muted">{post.data.summary}</p>
        )}
      </Link>
      {!compact && post.tags?.length > 0 && (
        <div className="mt-1">
          <TagLinks tags={post.tags.map((tag) => [tag])} />
        </div>
      )}
    </li>
  );
}
