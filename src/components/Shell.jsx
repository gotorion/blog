import NavLinks from "./NavLinks";
import ThemeSwitch from "./ThemeSwitch";
import ThemeProvider from "./ThemeProvider";
import Script from "next/script";
import { siGithub, siX } from "simple-icons";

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
      <body>
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur">
              <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-3 px-4 sm:px-6">
                <a
                  href="/"
                  aria-label="李俊辉的首页"
                  className="whitespace-nowrap text-base font-semibold tracking-tight hover:opacity-80 sm:text-lg"
                >
                  李俊辉
                </a>
                <nav
                  className="flex min-w-0 items-center gap-1 sm:gap-2"
                  aria-label="主导航"
                >
                  <NavLinks />
                  <span className="mx-1 hidden h-4 w-px bg-[var(--line)] sm:block" aria-hidden="true"></span>
                  <div
                    className="hidden items-center gap-2 sm:flex"
                    role="group"
                    aria-label="社交媒体"
                  >
                    {navSocials.map((social) => (
                      <a
                        key={social.href}
                        href={social.href}
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label={social.label}
                        title={social.label}
                        className="text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
                          <path d={social.path}></path>
                        </svg>
                      </a>
                    ))}
                  </div>
                  <ThemeSwitch />
                </nav>
              </div>
            </header>

            <main className="mx-auto w-full max-w-4xl flex-1 px-4 pt-10 pb-16 sm:px-6">
              {children}
            </main>

            <footer className="border-t border-[var(--line)] py-8 text-sm text-[var(--muted)]">
              <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
                <a href="/" className="hover:text-[var(--fg)]">
                  © {new Date().getFullYear()} 李俊辉
                </a>
                <div className="flex items-center gap-4">
                  {navSocials.map((social) => (
                    <a
                      key={social.href}
                      href={social.href}
                      target="_blank"
                      rel="me noopener noreferrer"
                      aria-label={social.label}
                      className="hover:text-[var(--fg)]"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
                        <path d={social.path}></path>
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </footer>
          </div>
          <Script src="/favicon-animation.js" />
        </ThemeProvider>
      </body>
    </html>
  );
}
