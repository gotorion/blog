import { createHash } from "node:crypto";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import GithubSlugger from "github-slugger";

export const blogRoot = path.join(process.cwd(), "src/content/blog");
export const updatesRoot = path.join(process.cwd(), "src/content/updates");

function publicationDay(date, filePath) {
  if (typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    const timestamp = Date.parse(date);
    if (Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === date) {
      return date;
    }
  }
  throw new Error(`${filePath} 的 date 必须是带引号的有效发布日期，例如 date: "2026-12-11"`);
}

export function getPosts() {
  return fs
    .readdirSync(blogRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap(({ name: id }) => {
      const file = path.join(blogRoot, id, "index.md");
      if (!fs.existsSync(file)) return [];
      const { data, content } = matter(fs.readFileSync(file, "utf8"));
      return data.title?.trim()
        ? [{
            id,
            data,
            content,
            day: publicationDay(data.date, file),
            tags: Array.isArray(data.tags)
              ? [...new Set(data.tags.filter((tag) => typeof tag === "string")
                  .map((tag) => tag.trim().normalize("NFC"))
                  .filter((tag) => tag && tag !== "." && tag !== ".." && !/[/%\\]/.test(tag)))]
              : [],
          }]
        : [];
    })
    .sort((a, b) => b.day.localeCompare(a.day) || a.id.localeCompare(b.id));
}

export function getTags(posts) {
  const counts = new Map();
  for (const { tags } of posts) {
    for (const tag of tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts].sort(([a], [b]) => a.localeCompare(b, "zh-CN"));
}

export function getUpdates() {
  if (!fs.existsSync(updatesRoot)) return [];
  return fs
    .readdirSync(updatesRoot, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        entry.name.endsWith(".md") &&
        entry.name.toLowerCase() !== "readme.md",
    )
    .map(({ name }) => {
      const id = name.replace(/\.md$/, "");
      const file = path.join(updatesRoot, name);
      const { data, content } = matter(fs.readFileSync(file, "utf8"));
      const date = data.date ?? name.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
      return {
        id,
        data: {
          ...data,
          title: typeof data.title === "string" ? data.title.trim() : "",
        },
        content,
        day: publicationDay(date, file),
      };
    })
    .sort((a, b) => b.day.localeCompare(a.day) || a.id.localeCompare(b.id));
}

export function getPage(name) {
  return matter(fs.readFileSync(`src/content/pages/${name}.md`, "utf8"));
}

export async function renderMarkdown(content, directory) {
  const headings = [];
  const slugger = new GithubSlugger();
  const parser = new Marked({
    async: true,
    async walkTokens(token) {
      if (
        token.type !== "image" ||
        !directory ||
        /^(?:[a-z]+:|[\/#])/i.test(token.href)
      )
        return;
      const source = path.resolve(directory, decodeURIComponent(token.href));
      if (!source.startsWith(path.resolve(directory) + path.sep))
        throw new Error("文章图片必须位于文章目录内");
      const bytes = await fs.promises.readFile(source);
      const digest = createHash("sha256").update(bytes).digest("hex");
      const raster = /\.(png|jpe?g|webp|avif)$/i.test(source);
      const name = digest + (raster ? ".webp" : path.extname(source));
      const target = path.join("public", "post-media", name);
      await fs.promises.mkdir(path.dirname(target), { recursive: true });
      await fs.promises.writeFile(
        target,
        raster ? await sharp(bytes).webp().toBuffer() : bytes,
      );
      token.href = "/post-media/" + name;
    },
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        const text = html.replace(/<[^>]+>/g, "");
        const slug = slugger.slug(text);
        if (depth === 2 || depth === 3) headings.push({ depth, text, slug });
        return `<h${depth} id="${slug}">${html}</h${depth}>`;
      },
    },
  });
  return { html: await parser.parse(content), headings };
}
