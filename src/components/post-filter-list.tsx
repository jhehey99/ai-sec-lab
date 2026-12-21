"use client";

import Link from "next/link";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { PostMeta } from "@/lib/posts";

interface PhaseOption {
  id: string;
  label: string;
}

interface PostFilterListProps {
  posts: PostMeta[];
  phases: PhaseOption[];
  tags: string[];
  moduleCodes: Record<string, string>;
}

export function PostFilterList({
  posts,
  phases,
  tags,
  moduleCodes,
}: PostFilterListProps) {
  const [selectedPhase, setSelectedPhase] = useState<string>("all");
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedPhase !== "all" && post.phase !== selectedPhase) {
        return false;
      }
      if (selectedTag !== "all" && !post.tags.includes(selectedTag)) {
        return false;
      }
      if (normalizedQuery.length > 0) {
        const haystack =
          `${post.title} ${post.summary} ${post.source} ${post.moduleId} ${post.tags.join(" ")}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }, [posts, selectedPhase, selectedTag, query]);

  const hasFilters =
    selectedPhase !== "all" || selectedTag !== "all" || query.trim().length > 0;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#27272a] bg-[#111113] p-4 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <label className="relative flex-1">
            <span className="sr-only">Search writeups</span>
            <Search
              className="w-4 h-4 text-[#71717a] absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search title, summary, module, or tag..."
              className="w-full rounded-lg border border-[#27272a] bg-[#09090b] pl-9 pr-3 py-2 text-sm text-[#f4f4f5] placeholder:text-[#71717a] focus:outline-none focus:border-sky-500/60"
            />
          </label>
          {hasFilters ? (
            <button
              type="button"
              onClick={() => {
                setSelectedPhase("all");
                setSelectedTag("all");
                setQuery("");
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#27272a] px-3 py-2 text-xs font-mono text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-[#18181b] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#71717a] mr-1">
            Phase
          </span>
          <button
            type="button"
            onClick={() => setSelectedPhase("all")}
            className={`px-2.5 py-1 rounded-md font-mono text-xs border transition-colors cursor-pointer ${
              selectedPhase === "all"
                ? "bg-sky-500/15 text-sky-300 border-sky-500/40"
                : "bg-[#09090b] text-[#a1a1aa] border-[#27272a] hover:text-[#f4f4f5]"
            }`}
          >
            All
          </button>
          {phases.map((phase) => (
            <button
              key={phase.id}
              type="button"
              onClick={() => setSelectedPhase(phase.id)}
              className={`px-2.5 py-1 rounded-md font-mono text-xs border transition-colors cursor-pointer ${
                selectedPhase === phase.id
                  ? "bg-sky-500/15 text-sky-300 border-sky-500/40"
                  : "bg-[#09090b] text-[#a1a1aa] border-[#27272a] hover:text-[#f4f4f5]"
              }`}
            >
              {phase.label}
            </button>
          ))}
        </div>

        {tags.length > 0 ? (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#71717a] mr-1">
              Tag
            </span>
            <button
              type="button"
              onClick={() => setSelectedTag("all")}
              className={`px-2 py-0.5 rounded font-mono text-[11px] border transition-colors cursor-pointer ${
                selectedTag === "all"
                  ? "bg-zinc-100 text-zinc-950 border-zinc-100"
                  : "bg-[#09090b] text-[#a1a1aa] border-[#27272a] hover:text-[#f4f4f5]"
              }`}
            >
              all
            </button>
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`px-2 py-0.5 rounded font-mono text-[11px] border transition-colors cursor-pointer ${
                  selectedTag === tag
                    ? "bg-zinc-100 text-zinc-950 border-zinc-100"
                    : "bg-[#09090b] text-[#a1a1aa] border-[#27272a] hover:text-[#f4f4f5]"
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <p className="font-mono text-xs text-[#71717a]">
        Showing {filtered.length} of {posts.length} writeups
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#27272a] bg-[#111113] p-8 text-center text-sm text-[#a1a1aa]">
          No writeups match the current filter.
        </div>
      ) : (
        <div className="grid gap-3">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              href={`/posts/${post.slug}`}
              className="group block rounded-xl border border-[#27272a] bg-[#111113] p-5 hover:border-sky-500/40 transition-colors"
            >
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#a1a1aa] mb-2">
                <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-200">
                  {moduleCodes[post.moduleId] ?? post.moduleId}
                </span>
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readingMinutes} min read</span>
                <span>·</span>
                <span>{post.source}</span>
              </div>

              <h2 className="text-base sm:text-lg font-semibold text-[#f4f4f5] group-hover:text-sky-400 transition-colors">
                {post.title}
              </h2>

              {post.summary ? (
                <p className="mt-1.5 text-sm text-[#a1a1aa] leading-relaxed">
                  {post.summary}
                </p>
              ) : null}

              {post.tags.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#27272a] bg-[#09090b] px-2 py-0.5 font-mono text-[11px] text-[#a1a1aa]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
