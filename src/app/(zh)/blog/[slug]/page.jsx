import { notFound } from "next/navigation";
import Post from "../../../../components/Post";
import { pageMetadata } from "../../../../lib/site";
import { getPosts } from "../../../../lib/content";
const lang = "zh-CN";
export const dynamicParams = false;
export function generateStaticParams() {
  return getPosts(lang).map(({ id: slug }) => ({ slug }));
}
async function lookup(params) {
  const { slug } = await params;
  return getPosts(lang).find((p) => p.id === slug) ?? notFound();
}
export async function generateMetadata({ params }) {
  const p = await lookup(params);
  return pageMetadata(
    lang,
    "/blog/" + p.id + "/",
    p.data.title,
    undefined,
    getPosts(lang === "en" ? "zh-CN" : "en").some((other) => other.id === p.id),
  );
}
export default async function Article({ params }) {
  return <Post post={await lookup(params)} lang={lang} />;
}
