import { getPosts } from "../lib/content";
export const metadata = {
  alternates: { canonical: "/" },
  description: "写软件，做独立项目，记录过程中的思考。",
};
export default function Home() {
  const siteURL = "https://lijunhui.me/";
  const posts = getPosts().sort((a, b) =>
    a.data.title.localeCompare(b.data.title, "zh-CN"),
  );
  const featured = posts.find(
    ({ id }) => id === "why-i-started-blogging-again",
  );
  const selectedPosts = posts
    .filter(({ id }) => id !== featured?.id)
    .slice(0, 3);
  const engineeringPost = posts.find(({ id }) => id === "tvm-tirx");
  const investingPost = posts.find(({ id }) => id === "my-invest-plan");
  const socialLinks = {
    github: "https://github.com/gotorion",
    x: "https://x.com/sigmoid1969",
    linkedin: "https://www.linkedin.com/in/li-junhui-944178280/",
  };
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "李俊辉",
      alternateName: "Junhui Li",
      url: siteURL,
      sameAs: [socialLinks.github, socialLinks.x, socialLinks.linkedin],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "李俊辉",
      alternateName: "lijunhui.me",
      url: siteURL,
      inLanguage: "zh-CN",
      publisher: { "@type": "Person", name: "李俊辉", url: siteURL },
    },
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-intro">
          <h1 id="home-title">
            你好，我是<span>李俊辉</span>。
          </h1>
          <p className="home-hero-sub">
            我是一名在上海工作的工程师。平时写软件、做独立项目，也在这里记录我对技术、阅读和投资的思考。
          </p>
          <div className="home-actions">
            <a className="button-primary" href="#home-topics">
              从这里开始
            </a>
            <a className="button-quiet" href={`/about/`}>
              关于我
            </a>
          </div>
        </div>
        {featured && (
          <aside className="home-feature" aria-labelledby="home-feature-title">
            <p>关于这个博客</p>
            <h2 id="home-feature-title">
              <a href={`/blog/${featured.id}/`}>{featured.data.title}</a>
            </h2>
          </aside>
        )}
      </section>

      <section
        className="home-topics"
        id="home-topics"
        aria-labelledby="home-topics-title"
      >
        <h2 id="home-topics-title">从你感兴趣的开始</h2>
        <ul className="home-topic-grid">
          {engineeringPost && (
            <li className="home-topic home-topic-tech">
              <h3>软件与技术</h3>
              <a href={`/blog/${engineeringPost.id}/`}>
                {engineeringPost.data.title}
              </a>
            </li>
          )}
          <li className="home-topic home-topic-code">
            <h3>独立项目</h3>
            <a href={socialLinks.github}>浏览 GitHub 仓库</a>
          </li>
          {investingPost && (
            <li className="home-topic home-topic-invest">
              <h3>投资笔记</h3>
              <a href={`/blog/${investingPost.id}/`}>
                {investingPost.data.title}
              </a>
            </li>
          )}
        </ul>
      </section>

      {selectedPosts.length > 0 && (
        <section className="home-writing" aria-labelledby="home-writing-title">
          <header className="home-writing-header">
            <h2 id="home-writing-title">文章选读</h2>
            <a href={`/blog/`}>全部文章</a>
          </header>
          <ul className="home-posts">
            {selectedPosts.map(({ id, data }) => (
              <li key={id}>
                <article>
                  <h3>
                    <a href={`/blog/${id}/`}>{data.title}</a>
                  </h3>
                </article>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
