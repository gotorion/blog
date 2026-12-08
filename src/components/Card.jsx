import Link from "next/link";

export default function Card({ post }) {
  return (
    <li className="py-6 first:pt-0">
      <article className="space-y-2">
        <dl className="text-sm text-[var(--muted)]">
          <dt className="sr-only">发布日期</dt>
          <dd>
            <time dateTime={post.day}>{post.day}</time>
          </dd>
        </dl>
        <h2 className="text-xl font-bold leading-snug tracking-tight sm:text-2xl">
          <Link href={"/blog/" + post.id + "/"} className="hover:underline underline-offset-4">
            {post.data.title}
          </Link>
        </h2>
        {post.data.summary && (
          <p className="text-[var(--muted)]">{post.data.summary}</p>
        )}
      </article>
    </li>
  );
}
