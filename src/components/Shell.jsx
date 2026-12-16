import NavLinks from "./NavLinks";
import PostSearch from "./PostSearch";
import ThemeSwitch from "./ThemeSwitch";
import ThemeProvider from "./ThemeProvider";
import { siGithub, siRss, siX } from "simple-icons";
import { rssPath } from "../lib/site";

const socialLinks = {
  github: "https://github.com/gotorion",
  x: "https://x.com/sigmoid1969",
};

const navSocials = [
  { label: "GitHub", href: socialLinks.github, path: siGithub.path },
  { label: "X", href: socialLinks.x, path: siX.path },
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
            <header className="sticky top-0 z-40 border-b border-line bg-bg">
              <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-1 px-3 sm:gap-3 sm:px-6">
                <a
                  href="/"
                  aria-label="李俊辉的博客首页"
                  className="whitespace-nowrap text-base font-semibold tracking-tight hover:opacity-70 min-[360px]:text-xl"
                >
                  李俊辉的博客
                </a>
                <nav className="flex min-w-0 items-center sm:gap-1" aria-label="主导航">
                  <NavLinks />
                  <PostSearch />
                  <span className="mx-2 hidden h-4 w-px bg-line sm:block" aria-hidden="true"></span>
                  <div className="hidden items-center gap-1 sm:flex" role="group" aria-label="社交媒体">
                    {navSocials.map((social) => (
                      <a
                        key={social.href}
                        href={social.href}
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label={social.label}
                        title={social.label}
                        className="inline-flex h-8 w-8 items-center justify-center text-muted hover:bg-nav-hover hover:text-nav-hover-text"
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
                          <path d={social.path}></path>
                        </svg>
                      </a>
                    ))}
                  </div>
                  <a
                    href={rssPath}
                    aria-label="RSS 订阅"
                    title="RSS 订阅"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-muted hover:bg-nav-hover hover:text-nav-hover-text focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
                      <path d={siRss.path} />
                    </svg>
                  </a>
                  <ThemeSwitch />
                </nav>
              </div>
            </header>

            <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-12 pb-20 sm:px-6">
              {children}
            </main>

            <footer className="border-t border-line py-8 text-sm text-muted">
              <div className="mx-auto flex max-w-3xl flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-4 text-xs leading-relaxed sm:px-6">
                <p className="m-0">
                  © {new Date().getFullYear()} 李俊辉。本站原创文章未经许可不得转载。
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <a href="/privacy/" className="hover:text-accent">隐私政策</a>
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
