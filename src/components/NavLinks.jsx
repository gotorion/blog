"use client";

import { usePathname } from "next/navigation";

const item =
  "whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm motion-safe:transition-colors hover:bg-nav-hover hover:text-nav-hover-text";

const links = [
  ["/", "首页"],
  ["/blog/", "博客"],
];

export default function NavLinks() {
  const path = usePathname().replace(/\/?$/, "/");
  return (
    <div className="flex items-center gap-0.5">
      {links.map(([url, label]) => {
        const active = path === url || (url === "/blog/" && path.startsWith(url));
        return (
          <a
            key={url}
            href={url}
            aria-current={active ? "page" : undefined}
            className={`${item} ${active ? "bg-surface text-fg" : "text-muted"}`}
          >
            {label}
          </a>
        );
      })}
    </div>
  );
}
