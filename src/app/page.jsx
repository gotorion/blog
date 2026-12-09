import Link from "next/link";
import Archive from "../components/Archive";
import { pageMetadata } from "../lib/site";

export const metadata = pageMetadata("/", "李俊辉", "李俊辉的最新文章。");

export default function Home() {
  return (
    <>
      <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-line pb-2">
        <h1 className="text-3xl tracking-tight">最近文章</h1>
        <Link href="/blog/" className="text-sm text-accent underline underline-offset-4">
          全部文章 →
        </Link>
      </div>
      <Archive limit={3} />
    </>
  );
}
