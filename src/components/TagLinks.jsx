import Link from "next/link";
import { tagUrl } from "../lib/site";

export default function TagLinks({ tags }) {
  if (!tags.length) return null;

  return (
    <ul aria-label="标签" className="flex flex-wrap gap-2">
      {tags.map(([tag, count]) => (
        <li key={tag}>
          <Link href={tagUrl(tag)} className="inline-block rounded-lg bg-surface px-2.5 py-1 text-sm text-muted hover:text-accent">
            {tag}{count !== undefined && <span className="ml-1 font-mono text-xs">({count})</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
