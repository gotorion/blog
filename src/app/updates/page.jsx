import { getUpdates, renderMarkdown, updatesRoot } from "../../lib/content";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata(
  "/updates/",
  "近况",
  "李俊辉的近况更新。",
);

function formatDay(day) {
  const [year, month, date] = day.split("-");
  return `${year} 年 ${Number(month)} 月 ${Number(date)} 日`;
}

export default async function Updates() {
  const updates = await Promise.all(
    getUpdates().map(async (update) => ({
      ...update,
      html: (await renderMarkdown(update.content, updatesRoot)).html,
    })),
  );

  return (
    <section>
      <h1 className="mb-6 text-3xl tracking-tight sm:text-4xl">近况</h1>
      {updates.length === 0 ? (
        <p className="text-muted">还没有更新。</p>
      ) : (
        <div className="divide-y divide-line">
          {updates.map((update) => (
            <article
              key={update.id}
              id={update.id}
              className="scroll-mt-20 py-6 first:pt-0 last:pb-0"
            >
              <header className="mb-3">
                {update.data.title ? (
                  <>
                    <time
                      dateTime={update.day}
                      className="mb-1 block text-sm text-muted"
                    >
                      {formatDay(update.day)}
                    </time>
                    <h2 className="text-2xl leading-snug font-semibold tracking-tight text-accent">
                      {update.data.title}
                    </h2>
                  </>
                ) : (
                  <h2 className="text-2xl leading-snug font-semibold tracking-tight text-accent">
                    <time dateTime={update.day}>{formatDay(update.day)}</time>
                  </h2>
                )}
              </header>
              <div
                className="prose max-w-none dark:prose-invert prose-p:my-3 prose-li:my-1 prose-a:font-normal prose-a:text-accent prose-a:underline prose-a:underline-offset-4 prose-a:hover:text-fg"
                dangerouslySetInnerHTML={{ __html: update.html }}
              />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
