export const site = "https://lijunhui.me";
export const rssPath = "/rss.xml";

export function tagUrl(tag) {
  return "/tags/" + encodeURIComponent(tag) + "/";
}

export function pageMetadata(route, title, description) {
  const url = route;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      types: { "application/rss+xml": rssPath },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "lijunhui.me",
      locale: "zh_CN",
      type:
        route.startsWith("/blog/") && route !== "/blog/"
          ? "article"
          : "website",
    },
  };
}
