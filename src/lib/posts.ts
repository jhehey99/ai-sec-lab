import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import { type HeadingItem, renderMarkdownWithToc } from "./markdown";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  moduleId: string;
  phase: string;
  source: string;
  tags: string[];
  summary: string;
  labUrl?: string;
  draft: boolean;
  readingMinutes: number;
}

export interface Post extends PostMeta {
  content: string;
  html: string;
  headings: HeadingItem[];
}

function normalizeDate(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && value.trim().length > 0) {
    return value.trim();
  }
  return "1970-01-01";
}

function estimateReadingMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

function parsePostFile(
  filename: string,
  raw: string,
): { meta: PostMeta; content: string } {
  const slug = filename.replace(/\.(md|mdx)$/i, "");
  const { data, content } = matter(raw);

  const tags = Array.isArray(data.tags)
    ? data.tags.map((tag) => String(tag).trim().toLowerCase()).filter(Boolean)
    : [];

  const meta: PostMeta = {
    slug,
    title: typeof data.title === "string" ? data.title.trim() : slug,
    date: normalizeDate(data.date),
    moduleId:
      typeof data.moduleId === "string"
        ? data.moduleId.trim()
        : "p1-auth-access",
    phase: typeof data.phase === "string" ? data.phase.trim() : "phase-1",
    source: typeof data.source === "string" ? data.source.trim() : "Lab Note",
    tags,
    summary: typeof data.summary === "string" ? data.summary.trim() : "",
    labUrl:
      typeof data.labUrl === "string" && data.labUrl.trim().length > 0
        ? data.labUrl.trim()
        : undefined,
    draft: Boolean(data.draft),
    readingMinutes: estimateReadingMinutes(content),
  };

  return { meta, content };
}

export const getAllPosts = cache(async (): Promise<PostMeta[]> => {
  let entries: string[];
  try {
    entries = await fs.readdir(POSTS_DIR);
  } catch {
    return [];
  }

  const markdownFiles = entries.filter((name) => /\.(md|mdx)$/i.test(name));
  const isProduction = process.env.NODE_ENV === "production";

  const loaded = await Promise.all(
    markdownFiles.map(async (filename) => {
      const fullPath = path.join(POSTS_DIR, filename);
      const raw = await fs.readFile(fullPath, "utf8");
      const { meta } = parsePostFile(filename, raw);
      return meta;
    }),
  );

  return loaded
    .filter((post) => !(isProduction && post.draft))
    .sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date);
      return b.slug.localeCompare(a.slug);
    });
});

export const getPostBySlug = cache(async (slug: string): Promise<Post | null> => {
  const safeSlug = path.basename(slug);
  if (safeSlug !== slug) return null;

  const isProduction = process.env.NODE_ENV === "production";

  for (const ext of [".md", ".mdx"]) {
    const candidate = path.join(POSTS_DIR, `${safeSlug}${ext}`);
    try {
      const raw = await fs.readFile(candidate, "utf8");
      const { meta, content } = parsePostFile(`${safeSlug}${ext}`, raw);
      if (isProduction && meta.draft) return null;
      const { html, headings } = await renderMarkdownWithToc(content);
      return { ...meta, content, html, headings };
    } catch {
      continue;
    }
  }

  return null;
});

export async function getPostsByModule(moduleId: string): Promise<PostMeta[]> {
  const posts = await getAllPosts();
  return posts.filter((post) => post.moduleId === moduleId);
}

export async function getAllTags(): Promise<string[]> {
  const posts = await getAllPosts();
  const tagSet = new Set<string>();
  for (const post of posts) {
    for (const tag of post.tags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
}
