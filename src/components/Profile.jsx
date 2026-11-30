import Archive from "./Archive";
import { prefix } from "../lib/site";
export default function Profile({ lang }) {
  const en = lang === "en";
  return (
    <div className="profile-sheet">
      <section className="intro">
        <p className="intro-place">{en ? "Shanghai, China" : "中国 · 上海"}</p>
        <h1>
          {en ? "Junhui Li" : "李俊辉"}
          <span lang={en ? "zh-CN" : "en"}>{en ? "李俊辉" : "Junhui Li"}</span>
        </h1>
        <p className="intro-text">
          {en
            ? "I’m a software engineer in Shanghai. I build independent projects and write about the tools I use, the books I read, and what I’m learning about investing."
            : "我是一名在上海工作的软件工程师。平时做独立项目，也写下我用过的工具、读过的书，以及学习投资时的思考。"}
        </p>
        <a className="intro-link" href={prefix(lang) + "/about/"}>
          {en ? "More about me" : "更多关于我"}{" "}
          <span aria-hidden="true">↗</span>
        </a>
      </section>
      <section className="journal">
        <header>
          <h2>{en ? "Recent writing" : "最近文章"}</h2>
          <a href={prefix(lang) + "/blog/"}>
            {en ? "All posts" : "全部文章"} <span aria-hidden="true">→</span>
          </a>
        </header>
        <Archive lang={lang} limit={3} />
      </section>
    </div>
  );
}
