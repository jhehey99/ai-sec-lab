import rehypeShiki from "@shikijs/rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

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

export async function renderMarkdown(markdown: string): Promise<string> {
  const file = await processor.process(markdown);
  return String(file);
}
