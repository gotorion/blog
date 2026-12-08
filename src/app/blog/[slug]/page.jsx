import { notFound } from "next/navigation";
import Post from "../../../components/Post";
import { pageMetadata } from "../../../lib/site";
import { getPosts } from "../../../lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ id: slug }) => ({ slug }));
}

async function lookup(params) {
  const { slug } = await params;
  return getPosts().find((p) => p.id === slug) ?? notFound();
}

export async function generateMetadata({ params }) {
  const p = await lookup(params);
  return pageMetadata("/blog/" + p.id + "/", p.data.title);
}

export default async function Article({ params }) {
  return <Post post={await lookup(params)} />;
}
