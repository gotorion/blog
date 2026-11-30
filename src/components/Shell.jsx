import NavLinks from "./NavLinks";
import Script from "next/script";
import { siGithub, siX } from "simple-icons";
import { getPosts } from "../lib/content";
const socialLinks = {
  github: "https://github.com/gotorion",
  x: "https://x.com/sigmoid1969",
  linkedin: "https://www.linkedin.com/in/li-junhui-944178280/",
};
const navSocials = [
  {
    label: "GitHub",
    href: socialLinks.github,
    path: siGithub.path,
  },
  {
    label: "X",
    href: socialLinks.x,
    path: siX.path,
  },
  {
    label: "LinkedIn",
    href: socialLinks.linkedin,
    path: "M5.4 7.8H2.2V21h3.2V7.8ZM3.8 2.4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM21.8 13.7c0-3.9-2-5.8-4.8-5.8a4.2 4.2 0 0 0-3.8 2.1V7.8H10V21h3.2v-6.5c0-1.7.3-3.4 2.5-3.4 2.1 0 2.1 2 2.1 3.5V21h3.2l.8-7.3Z",
  },
];
export default function Shell({ children, lang }) {
  return (
    <html lang={lang}>
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <a
              className="site-title"
              href={lang === "en" ? "/en/" : "/"}
              aria-label={lang === "en" ? "Junhui Li — Home" : "李俊辉的首页"}
            >
              <span className="header-mark" aria-hidden="true">
                <span>Lifelong Learner</span>
                <canvas width="420" height="88" hidden></canvas>
              </span>
            </a>
            <nav
              className="site-nav"
              aria-label={lang === "en" ? "Main navigation" : "主导航"}
            >
              <NavLinks
                lang={lang}
                translatedIds={getPosts(lang === "en" ? "zh-CN" : "en").map(
                  (p) => p.id,
                )}
              />
              <span className="nav-divider" aria-hidden="true"></span>
              <div
                className="nav-social"
                role="group"
                aria-label={lang === "en" ? "Social links" : "社交媒体"}
              >
                {navSocials.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={social.path}></path>
                    </svg>
                  </a>
                ))}
              </div>
            </nav>
          </div>
        </header>
        <main className="container site-main">{children}</main>
        <Script src="/header-mark.js" />
        <Script src="/favicon-animation.js" />
      </body>
    </html>
  );
}
