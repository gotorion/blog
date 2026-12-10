import Link from "next/link";
import { tagUrl } from "../lib/site";
import Badge from "./Badge";

export default function TagLinks({ tags }) {
  if (!tags.length) return null;

  return (
    <ul aria-label="标签" className="flex flex-wrap gap-2">
      {tags.map(([tag, count]) => (
        <li key={tag}>
          <Link href={tagUrl(tag)} className="inline-flex min-h-8 items-center rounded-full text-muted hover:text-accent focus-visible:outline-2 focus-visible:outline-accent">
            <Badge>
              {tag}{count !== undefined && <span className="font-mono">({count})</span>}
            </Badge>
          </Link>
        </li>
      ))}
    </ul>
  );
}
