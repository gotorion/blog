"use client";

import { useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";

// Bottom sheet adapted from shadcn/ui's Radix Sheet.
export default function MobileContents({ headings }) {
  const selectedHeading = useRef(null);

  return (
    <Dialog.Root>
      <Dialog.Trigger className="mt-6 flex min-h-11 w-full cursor-pointer items-center justify-between rounded-xl border border-line bg-surface px-4 text-sm font-medium hover:text-accent focus-visible:outline-2 focus-visible:outline-accent md:hidden">
        文章目录
        <span aria-hidden="true" className="text-muted">⌄</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-fg/30" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 bottom-0 z-50 flex max-h-[75dvh] flex-col rounded-t-2xl border border-line bg-bg text-fg shadow-lg"
          onCloseAutoFocus={(event) => {
            const heading = selectedHeading.current;
            selectedHeading.current = null;
            if (heading) {
              event.preventDefault();
              heading.focus({ preventScroll: true });
              heading.scrollIntoView();
            }
          }}
        >
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-2">
            <Dialog.Title className="text-base font-semibold">文章目录</Dialog.Title>
            <Dialog.Close className="min-h-11 cursor-pointer rounded-lg px-3 text-sm text-muted hover:bg-surface hover:text-accent focus-visible:outline-2 focus-visible:outline-accent">
              关闭
            </Dialog.Close>
          </div>
          <nav aria-label="文章目录" className="min-h-0 overflow-y-auto overscroll-contain px-5 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <ol>
              {headings.map(({ slug, depth, text }) => (
                <li key={slug} className={depth === 3 ? "pl-4" : undefined}>
                  <Dialog.Close asChild>
                    <a
                      href={`#${slug}`}
                      className="block rounded-lg px-2 py-3 text-sm leading-snug text-muted hover:bg-surface hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                      onClick={(event) => {
                        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) {
                          event.stopPropagation();
                          return;
                        }
                        const heading = document.getElementById(slug);
                        if (heading) {
                          heading.tabIndex = -1;
                          selectedHeading.current = heading;
                        }
                      }}
                    >
                      {text}
                    </a>
                  </Dialog.Close>
                </li>
              ))}
            </ol>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
