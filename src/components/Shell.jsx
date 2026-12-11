import NavLinks from "./NavLinks";
import ThemeSwitch from "./ThemeSwitch";
import ThemeProvider from "./ThemeProvider";
import { siGithub, siRss, siX } from "simple-icons";
import { rssPath } from "../lib/site";

const socialLinks = {
  github: "https://github.com/gotorion",
  x: "https://x.com/sigmoid1969",
  linkedin: "https://www.linkedin.com/in/li-junhui-944178280/",
};

const navSocials = [
  { label: "GitHub", href: socialLinks.github, path: siGithub.path },
  { label: "X", href: socialLinks.x, path: siX.path },
  {
    label: "LinkedIn",
    href: socialLinks.linkedin,
    path: "M5.4 7.8H2.2V21h3.2V7.8ZM3.8 2.4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM21.8 13.7c0-3.9-2-5.8-4.8-5.8a4.2 4.2 0 0 0-3.8 2.1V7.8H10V21h3.2v-6.5c0-1.7.3-3.4 2.5-3.4 2.1 0 2.1 2 2.1 3.5V21h3.2l.8-7.3Z",
  },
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
              <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 px-4 sm:px-6">
                <a
                  href="/"
                  aria-label="李俊辉的首页"
                  className="whitespace-nowrap font-semibold text-lg tracking-tight hover:opacity-70"
                >
                  李俊辉
                </a>
                <nav className="flex min-w-0 items-center gap-1" aria-label="主导航">
                  <NavLinks />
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
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-nav-hover hover:text-nav-hover-text"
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
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-nav-hover hover:text-nav-hover-text focus-visible:outline-2 focus-visible:outline-accent"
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
              <div className="mx-auto flex max-w-3xl items-baseline justify-between gap-3 px-4 text-xs leading-relaxed sm:px-6">
                <p className="m-0">
                  © {new Date().getFullYear()} 李俊辉。本站原创文章未经许可不得转载。
                </p>
                <p className="m-0 text-right sm:whitespace-nowrap">
                  Made with Next.js + Cloudflare
                </p>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
