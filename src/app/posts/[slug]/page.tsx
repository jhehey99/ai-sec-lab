import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getModuleById } from "@/data/curriculum";
import { formatDate } from "@/lib/format";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return { title: "Note Not Found" };
  }
  return {
    title: post.title,
    description: post.summary,
  };
}

export default async function PostDetailPage({ params }: PostPageProps) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    getPostBySlug(slug),
    getAllPosts(),
  ]);

  if (!post) notFound();

  const linkedModule = getModuleById(post.moduleId);
  const currentIndex = allPosts.findIndex((item) => item.slug === post.slug);
  const newerPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const olderPost =
    currentIndex >= 0 && currentIndex < allPosts.length - 1
      ? allPosts[currentIndex + 1]
      : null;

  return (
    <div className="max-w-2xl space-y-7">
      <header className="space-y-4">
        <Link
          href="/posts"
          className="inline-flex items-center gap-1 font-mono text-xs text-[#a1a1aa] hover:text-sky-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Notes
        </Link>

        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f4f4f5] leading-tight">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-[#a1a1aa]">
          <Link
            href={`/curriculum/${post.moduleId}`}
            translate="no"
            className="text-zinc-200 hover:text-sky-400 transition-colors"
          >
            {linkedModule?.code ?? post.moduleId}
          </Link>
          <span>·</span>
          <span>{formatDate(post.date)}</span>
          <span>·</span>
          <span>{post.readingMinutes} min</span>
          <span>·</span>
          <span>{post.source}</span>
          {post.labUrl ? (
            <>
              <span>·</span>
              <a
                href={post.labUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-sky-400 hover:text-sky-300 transition-colors"
              >
                Lab
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </>
          ) : null}
        </div>

        {post.summary ? (
          <p className="border-l-2 border-sky-400/70 pl-3.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
            {post.summary}
          </p>
        ) : null}

        {post.headings.length > 0 ? (
          <nav
            aria-label="Sections"
            className="border-y border-zinc-800/80 py-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-[#a1a1aa]"
          >
            {post.headings.map((heading, idx) => (
              <span key={heading.id} className="inline-flex items-center gap-3">
                {idx > 0 ? (
                  <span aria-hidden="true" className="text-zinc-700">
                    /
                  </span>
                ) : null}
                <a
                  href={`#${heading.id}`}
                  className="hover:text-sky-400 transition-colors"
                >
                  {heading.text}
                </a>
              </span>
            ))}
          </nav>
        ) : null}
      </header>

      <article
        className="prose-lab"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />

      {newerPost || olderPost ? (
        <nav
          aria-label="Adjacent notes"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-6 border-t border-zinc-800/80 text-sm"
        >
          {olderPost ? (
            <Link
              href={`/posts/${olderPost.slug}`}
              className="text-[#a1a1aa] hover:text-sky-400 transition-colors truncate"
            >
              ← {olderPost.title}
            </Link>
          ) : (
            <span />
          )}

          {newerPost ? (
            <Link
              href={`/posts/${newerPost.slug}`}
              className="text-[#a1a1aa] hover:text-sky-400 transition-colors sm:text-right truncate"
            >
              {newerPost.title} →
            </Link>
          ) : null}
        </nav>
      ) : null}
    </div>
  );
}
