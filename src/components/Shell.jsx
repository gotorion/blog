import NavLinks from "./NavLinks";
import PostSearch from "./PostSearch";
import ThemeSwitch from "./ThemeSwitch";
import ThemeProvider from "./ThemeProvider";
import { rssPath } from "../lib/site";

const socials = [
  { label: "GitHub", href: "https://github.com/gotorion", external: true },
  { label: "X", href: "https://x.com/sigmoid1969", external: true },
  { label: "写信", href: "mailto:lijunhui.yolo@gmail.com" },
];

export default function Shell({ children }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="/fonts/chill-huo-song/font.css" />
      </head>
      <body className="bg-bg text-fg">
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <div className="mx-auto w-full max-w-5xl flex-1 px-4 pt-8 pb-16 sm:px-6 sm:pt-12 lg:px-8">
              <header className="text-center">
                <a
                  href="/"
                  aria-label="李俊辉的博客首页"
                  className="inline-block text-3xl leading-tight font-bold tracking-[0.18em] indent-[0.18em] hover:opacity-70 sm:text-5xl"
                >
                  李俊辉的博客
                </a>
                <p className="mt-3 text-xs tracking-[0.32em] indent-[0.32em] text-muted sm:text-sm">
                  投资 · 阅读 · 写作
                </p>
              </header>

              <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12">
                <aside className="lg:sticky lg:top-10 lg:self-start">
                  <div className="border border-line bg-surface/50 px-4 py-3 sm:px-5 sm:py-5">
                    <NavLinks />
                    <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-line pt-3 lg:mt-4 lg:flex-col lg:items-end lg:gap-2 lg:pt-4">
                      <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm lg:flex-col lg:items-end lg:gap-2">
                        <li>
                          <a href={rssPath} className="text-accent underline-offset-4 hover:text-fg hover:underline">
                            RSS
                          </a>
                        </li>
                        {socials.map((social) => (
                          <li key={social.href}>
                            <a
                              href={social.href}
                              {...(social.external
                                ? { target: "_blank", rel: "me noopener noreferrer" }
                                : {})}
                              className="text-accent underline-offset-4 hover:text-fg hover:underline"
                            >
                              {social.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center gap-1 lg:w-full lg:justify-end lg:border-t lg:border-line lg:pt-2">
                        <PostSearch />
                        <ThemeSwitch />
                      </div>
                    </div>
                  </div>
                </aside>

                <main className="min-w-0">{children}</main>
              </div>
            </div>

            <footer className="border-t border-line py-8 text-sm text-muted">
              <div className="mx-auto flex max-w-5xl flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-4 text-xs leading-relaxed sm:px-6 lg:px-8">
                <p className="m-0">
                  © {new Date().getFullYear()} 李俊辉。本站原创文章未经许可不得转载。
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <a href="/privacy/" className="hover:text-accent">
                    隐私政策
                  </a>
                  <span>Made with Next.js + Cloudflare</span>
                </div>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
