import rehypeShiki from "@shikijs/rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

export interface HeadingItem {
  id: string;
  text: string;
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  // Keep allowDangerousHtml false (default) so raw HTML/XSS payloads are never rendered raw.
  .use(remarkRehype)
  .use(rehypeSlug)
  .use(rehypeShiki, {
    theme: "github-dark-default",
    defaultLanguage: "text",
    fallbackLanguage: "text",
  })
  .use(rehypeStringify);

function decodeEntities(value: string): string {
  return value
    .replace(/&amp;|&#x26;/g, "&")
    .replace(/&lt;|&#x3[cC];/g, "<")
    .replace(/&gt;|&#x3[eE];/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'");
}

function extractHeadings(html: string): HeadingItem[] {
  const headings: HeadingItem[] = [];
  const pattern = /<h2\s+id="([^"]+)">([\s\S]*?)<\/h2>/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(html)) !== null) {
    const id = match[1];
    const plain = decodeEntities(match[2].replace(/<[^>]+>/g, "")).trim();
    if (id && plain) {
      headings.push({ id, text: plain });
    }
  }
  return headings;
}

export async function renderMarkdownWithToc(
  markdown: string,
): Promise<{ html: string; headings: HeadingItem[] }> {
  const file = await processor.process(markdown);
  const html = String(file);
  return {
    html,
    headings: extractHeadings(html),
  };
}

export async function renderMarkdown(markdown: string): Promise<string> {
  const { html } = await renderMarkdownWithToc(markdown);
  return html;
}
