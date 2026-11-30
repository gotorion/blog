"use client";
import { usePathname } from "next/navigation";
const navItems = [
  { href: `/`, label: "首页", exact: true },
  { href: `/blog/`, label: "博客" },
  { href: `/about/`, label: "关于" },
];

export default function NavLinks() {
  const path = usePathname();
  return (
    <div className="nav-links">
      {navItems.map(({ href, label, exact }) => {
        const active = exact ? path === href : (path + "/").startsWith(href);
        return (
          <a
            key={href}
            href={href}
            className={active ? "is-active" : undefined}
            aria-current={active ? "page" : undefined}
          >
            {label}
          </a>
        );
      })}
    </div>
  );
}
