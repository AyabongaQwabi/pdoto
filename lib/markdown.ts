import fs from "fs";
import path from "path";
import matter from "gray-matter";

export type ContentKind = "journal" | "press";

export type MarkdownEntry = {
  slug: string;
  title: string;
  date: string;
  category?: string;
  publication?: string;
  excerpt: string;
  coverImage: string;
  summary?: string;
  mediaContact?: string;
  sources?: string[];
  bodyHtml: string;
};

const contentRoot = path.join(process.cwd(), "content");

function inlineMarkdown(text: string) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>');
}

export function markdownToHtml(markdown: string) {
  const lines = markdown.trim().split(/\r?\n/);
  const html: string[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  function flushParagraph() {
    if (!paragraph.length) return;
    html.push(`<p>${inlineMarkdown(paragraph.join(" "))}</p>`);
    paragraph = [];
  }

  function flushList() {
    if (!list.length) return;
    html.push(`<ul>${list.map((item) => `<li>${inlineMarkdown(item)}</li>`).join("")}</ul>`);
    list = [];
  }

  for (const line of lines) {
    if (!line.trim()) {
      flushParagraph();
      flushList();
      continue;
    }
    if (line.startsWith("### ")) {
      flushParagraph();
      flushList();
      html.push(`<h3>${inlineMarkdown(line.slice(4))}</h3>`);
      continue;
    }
    if (line.startsWith("## ")) {
      flushParagraph();
      flushList();
      html.push(`<h2>${inlineMarkdown(line.slice(3))}</h2>`);
      continue;
    }
    if (line.startsWith("> ")) {
      flushParagraph();
      flushList();
      html.push(`<blockquote>${inlineMarkdown(line.slice(2))}</blockquote>`);
      continue;
    }
    if (line.startsWith("- ")) {
      flushParagraph();
      list.push(line.slice(2));
      continue;
    }
    paragraph.push(line);
  }

  flushParagraph();
  flushList();
  return html.join("\n");
}

export function getMarkdownEntries(kind: ContentKind): MarkdownEntry[] {
  const directory = path.join(contentRoot, kind);
  if (!fs.existsSync(directory)) return [];

  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(directory, file), "utf8");
      const parsed = matter(raw);
      return {
        slug,
        title: parsed.data.title || slug,
        date: parsed.data.date || "2026-01-01",
        category: parsed.data.category,
        publication: parsed.data.publication,
        excerpt: parsed.data.excerpt || parsed.data.summary || "",
        coverImage: parsed.data.coverImage || parsed.data.image || "/images/gallery-wide.jpg",
        summary: parsed.data.summary,
        mediaContact: parsed.data.mediaContact,
        sources: parsed.data.sources || [],
        bodyHtml: markdownToHtml(parsed.content)
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getMarkdownEntry(kind: ContentKind, slug: string) {
  return getMarkdownEntries(kind).find((entry) => entry.slug === slug);
}
