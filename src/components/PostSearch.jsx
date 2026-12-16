"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";

function highlight(text, term) {
  if (!term) return text;
  const lower = text.toLowerCase();
  const parts = [];
  let start = 0;
  for (let i = lower.indexOf(term); i >= 0; i = lower.indexOf(term, start)) {
    parts.push(text.slice(start, i));
    start = i + term.length;
    parts.push(
      <mark key={i} className="bg-accent/10 font-semibold text-accent">
        {text.slice(i, start)}
      </mark>
    );
  }
  return [...parts, text.slice(start)];
}

function search(posts, term) {
  if (!term) return posts.slice(0, 5);
  return posts.flatMap((post) => {
    const index = post.text.toLowerCase().indexOf(term);
    const rank = post.title.toLowerCase().includes(term) ? 0
      : post.tags.some((tag) => tag.toLowerCase().includes(term)) ? 1
      : index >= 0 ? 2 : -1;
    if (rank < 0) return [];
    const start = Math.max(0, index - 24);
    const end = start + 80 + term.length;
    const excerpt = (start ? "…" : "") + post.text.slice(start, end)
      + (end < post.text.length ? "…" : "");
    return [{ ...post, rank, excerpt }];
  }).sort((a, b) => a.rank - b.rank);
}

export default function PostSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [posts, setPosts] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    function shortcut(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k" && !event.isComposing) {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  useEffect(() => {
    if (!open || posts) return;
    const controller = new AbortController();
    fetch("/search.json", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json();
      })
      .then(setPosts)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [open, posts]);

  const term = query.trim().toLowerCase();
  const results = search(posts ?? [], term);
  return (
    <Dialog.Root open={open} onOpenChange={(value) => {
      setOpen(value);
      setQuery("");
      setFailed(false);
    }}>
      <Dialog.Trigger
        aria-label="搜索博文"
        aria-keyshortcuts="Control+k Meta+k"
        title="搜索博文（Ctrl / ⌘ + K）"
        className="inline-flex size-8 shrink-0 items-center justify-center text-muted hover:bg-nav-hover hover:text-nav-hover-text"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="10.5" cy="10.5" r="7" />
          <path d="m16 16 5 5" strokeLinecap="round" />
        </svg>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-fg/25" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-3 top-[8dvh] z-50 mx-auto flex max-h-[80dvh] max-w-xl flex-col overflow-hidden rounded-xl border border-line bg-bg text-fg shadow-xl"
        >
          <Dialog.Title className="sr-only">搜索博文</Dialog.Title>
          <div className="flex items-center gap-3 border-b border-line px-4 py-3">
            <input
              type="search"
              aria-label="搜索标题、正文或标签"
              placeholder="搜索标题、正文或标签"
              className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.nativeEvent.isComposing && term && results.length) {
                  window.location.assign(results[0].url);
                }
              }}
            />
            <Dialog.Close className="text-sm text-muted hover:text-accent">关闭</Dialog.Close>
          </div>
          <p role="status" className="px-4 py-2 text-xs text-muted">
            {failed ? "加载失败，请关闭后重试" : !posts ? "正在加载…" : !term ? "最近文章"
              : results.length ? `找到 ${results.length} 篇文章` : "没有找到相关文章，试试其他关键词"}
          </p>
          <ul className="overflow-y-auto overscroll-contain pb-2">
            {results.map(({ url, title, day, tags, excerpt }) => (
              <li key={url}>
                <a href={url} className="block px-4 py-3 wrap-anywhere hover:bg-surface focus-visible:bg-surface">
                  <div className="font-semibold">{highlight(title, term)}</div>
                  {excerpt && <p className="mt-1 text-sm leading-relaxed">{highlight(excerpt, term)}</p>}
                  <div className="mt-1 flex flex-wrap gap-x-3 text-xs text-muted">
                    <time dateTime={day}>{day}</time>
                    {tags.map((tag) => <span key={tag}>#{highlight(tag, term)}</span>)}
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
