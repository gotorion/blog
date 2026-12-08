import Link from "next/link";
import Archive from "./Archive";

const link = "link text-sm";

export default function Profile() {
  return (
    <div className="mx-auto max-w-3xl">
      <section className="mb-14">
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          李俊辉
        </h1>
        <p className="mb-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
          我是一名在上海工作的软件工程师。平时做独立项目，也写下我用过的工具、读过的书，以及学习投资时的思考。
        </p>
        <Link href="/about/" className={link}>
          更多关于我 →
        </Link>
      </section>

      <section>
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
            最近文章
          </h2>
          <Link href="/blog/" className={link}>
            全部文章 →
          </Link>
        </div>
        <Archive limit={3} />
      </section>
    </div>
  );
}
