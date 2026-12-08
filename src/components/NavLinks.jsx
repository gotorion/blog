"use client";

import { usePathname } from "next/navigation";

const item =
  "whitespace-nowrap rounded px-1.5 py-1.5 text-xs font-medium transition-colors hover:bg-[var(--surface)] sm:px-2 sm:text-sm";

const links = [
  ["/", "首页"],
  ["/blog/", "博客"],
  ["/about/", "关于"],
];

export default function NavLinks() {
  const path = usePathname().replace(/\/?$/, "/");
  return (
    <div className="flex items-center gap-1">
      {links.map(([url, label]) => {
        const active = path === url || (url === "/blog/" && path.startsWith(url));
        return (
          <a
            key={url}
            href={url}
            aria-current={active ? "page" : undefined}
            className={`${item} ${
              active ? "bg-[var(--surface)] text-[var(--fg)]" : "text-[var(--muted)]"
            }`}
          >
            {label}
          </a>
        );
      })}
    </div>
  );
}
