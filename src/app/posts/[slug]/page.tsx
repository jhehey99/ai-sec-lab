import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getModuleById } from "@/data/curriculum";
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
    return { title: "Writeup Not Found" };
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
    <div className="space-y-8">
      <header className="space-y-4 border-b border-[#27272a] pb-6">
        <Link
          href="/posts"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#a1a1aa] hover:text-sky-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Back to Writeups
        </Link>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#a1a1aa]">
          <Link
            href={`/curriculum/${post.moduleId}`}
            className="rounded bg-zinc-800 px-2 py-0.5 text-zinc-200 hover:bg-sky-500/20 hover:text-sky-300 transition-colors"
          >
            {linkedModule
              ? `${linkedModule.code} · ${linkedModule.id}`
              : post.moduleId}
          </Link>
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.readingMinutes} min read</span>
          <span>·</span>
          <span>{post.source}</span>
          {post.labUrl ? (
            <>
              <span>·</span>
              <a
                href={post.labUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300"
              >
                Lab URL
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </>
          ) : null}
        </div>

        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f4f4f5] leading-tight">
          {post.title}
        </h1>

        {post.summary ? (
          <p className="text-base text-[#a1a1aa] leading-relaxed max-w-3xl">
            {post.summary}
          </p>
        ) : null}

        {post.tags.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-[#27272a] bg-[#111113] px-2 py-0.5 font-mono text-[11px] text-[#a1a1aa]"
              >
                #{tag}
              </span>
            ))}
          </div>
        ) : null}
      </header>

      <article
        className="prose-lab max-w-3xl"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />

      {newerPost || olderPost ? (
        <nav
          aria-label="Adjacent writeups"
          className="grid sm:grid-cols-2 gap-3 pt-8 border-t border-[#27272a]"
        >
          {olderPost ? (
            <Link
              href={`/posts/${olderPost.slug}`}
              className="group rounded-xl border border-[#27272a] bg-[#111113] p-4 hover:border-sky-500/40 transition-colors"
            >
              <p className="font-mono text-[11px] text-[#71717a] mb-1 inline-flex items-center gap-1">
                <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                Older writeup
              </p>
              <p className="text-sm font-medium text-[#f4f4f5] group-hover:text-sky-400 transition-colors">
                {olderPost.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {newerPost ? (
            <Link
              href={`/posts/${newerPost.slug}`}
              className="group rounded-xl border border-[#27272a] bg-[#111113] p-4 hover:border-sky-500/40 transition-colors sm:text-right"
            >
              <p className="font-mono text-[11px] text-[#71717a] mb-1 inline-flex items-center gap-1 sm:justify-end">
                Newer writeup
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </p>
              <p className="text-sm font-medium text-[#f4f4f5] group-hover:text-sky-400 transition-colors">
                {newerPost.title}
              </p>
            </Link>
          ) : null}
        </nav>
      ) : null}
    </div>
  );
}
