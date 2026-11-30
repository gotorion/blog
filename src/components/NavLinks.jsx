"use client";
import { usePathname } from "next/navigation";
import { prefix } from "../lib/site";
export default function NavLinks({ lang, translatedIds }) {
  const path = usePathname();
  const en = lang === "en";
  const route = (en ? path.replace(/^\/en(?=\/|$)/, "") : path).replace(
    /\/?$/,
    "/",
  );
  const other = en ? "zh-CN" : "en";
  const slug = route.match(/^\/blog\/([^/]+)\/$/)?.[1];
  const destination = slug && !translatedIds.includes(slug) ? "/blog/" : route;
  return (
    <div className="nav-links">
      {[
        ["/", en ? "Home" : "首页"],
        ["/blog/", en ? "Blog" : "博客"],
        ["/about/", en ? "About" : "关于"],
      ].map(([url, label]) => {
        const active =
          route === url || (url === "/blog/" && route.startsWith(url));
        return (
          <a
            key={url}
            href={prefix(lang) + url}
            className={active ? "is-active" : undefined}
            aria-current={active ? "page" : undefined}
          >
            {label}
          </a>
        );
      })}
      <a
        className="language-switch"
        lang={other}
        hrefLang={other}
        href={prefix(other) + destination}
      >
        {en ? "中文" : "English"}
      </a>
    </div>
  );
}
