"use client";

import { usePathname } from "next/navigation";

const item =
  "inline-block text-base tracking-[0.14em] text-accent underline-offset-4 motion-safe:transition-colors hover:text-fg hover:underline";

const links = [
  ["/", "首页"],
  ["/updates/", "近况"],
  ["/projects/", "项目"],
  ["/blog/", "博客"],
];

export default function NavLinks() {
  const path = usePathname().replace(/\/?$/, "/");
  return (
    <nav aria-label="主导航">
      <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:gap-x-6 lg:flex-col lg:items-end lg:gap-2.5">
        {links.map(([url, label]) => {
          const active =
            path === url || (url !== "/" && path.startsWith(url));
          return (
            <li key={url}>
              <a
                href={url}
                aria-current={active ? "page" : undefined}
                className={`${item} ${active ? "font-semibold text-fg no-underline" : ""}`}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
