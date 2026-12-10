import Archive from "../../components/Archive";
import TagLinks from "../../components/TagLinks";
import { getPosts, getTags } from "../../lib/content";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata("/blog/", "博客", "软件、阅读和投资笔记。");

export default function Blog() {
  const posts = getPosts();
  const months = Object.groupBy(posts, (post) => post.day.slice(0, 7));
  const archives = Object.entries(months).map(([month, entries]) => {
    const [year, number] = month.split("-");
    return { month, label: `${year} 年 ${Number(number)} 月`, entries };
  });

  return (
    <section>
      <h1 className="mb-6 text-3xl tracking-tight sm:text-4xl">博客</h1>
      <TagLinks tags={getTags(posts)} />
      <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1fr)_10rem]">
        {archives.length > 0 && (
          <aside className="border-b border-line pb-4 md:sticky md:top-20 md:col-start-2 md:row-start-1 md:self-start md:border-b-0 md:border-l md:pb-0 md:pl-5">
            <nav aria-labelledby="monthly-archive">
              <h2 id="monthly-archive" className="mb-2 text-sm font-semibold">归档</h2>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 md:flex-col">
                {archives.map(({ month, label, entries }) => (
                  <li key={month}>
                    <a href={`#month-${month}`} className="flex justify-between gap-2 text-sm text-muted hover:text-accent">
                      <time dateTime={month}>{label}</time>
                      <span className="font-mono">{entries.length}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        )}
        <div className="space-y-6 md:col-start-1 md:row-start-1">
          {archives.map(({ month, label, entries }) => (
            <section key={month} id={`month-${month}`} className="scroll-mt-20">
              <h2 className="mb-1 border-b border-line pb-2 text-sm font-medium text-muted">
                <time dateTime={month}>{label}</time>
              </h2>
              <Archive posts={entries} titleLevel="h3" />
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
