export const site = "https://lijunhui.me";
export function prefix(lang) {
  return lang === "en" ? "/en" : "";
}
export function pageMetadata(
  lang,
  route,
  title,
  description,
  hasTranslation = true,
) {
  const url = prefix(lang) + route;
  const languages = hasTranslation
    ? { "zh-CN": route, en: "/en" + route, "x-default": route }
    : undefined;
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      title,
      description,
      url,
      siteName: "lijunhui.me",
      locale: lang === "en" ? "en_US" : "zh_CN",
      type:
        route.startsWith("/blog/") && route !== "/blog/"
          ? "article"
          : "website",
    },
  };
}
