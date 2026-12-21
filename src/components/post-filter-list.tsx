"use client";

import Link from "next/link";
import { Search, X } from "lucide-react";
import { useMemo, useSyncExternalStore } from "react";
import { formatDate } from "@/lib/format";
import type { PostMeta } from "@/lib/posts";

interface PhaseOption {
  id: string;
  label: string;
}

interface PostFilterListProps {
  posts: PostMeta[];
  phases: PhaseOption[];
  moduleCodes: Record<string, string>;
}

const FILTER_EVENT = "lab-filter-change";

function subscribeToSearch(callback: () => void): () => void {
  window.addEventListener("popstate", callback);
  window.addEventListener(FILTER_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(FILTER_EVENT, callback);
  };
}

function getSearchSnapshot(): string {
  return window.location.search;
}

function getServerSearchSnapshot(): string {
  return "";
}

function updateQueryParams(phase: string, query: string) {
  const params = new URLSearchParams();
  if (phase !== "all") params.set("phase", phase);
  if (query.length > 0) params.set("q", query);
  const qs = params.toString();
  const nextUrl = qs
    ? `${window.location.pathname}?${qs}`
    : window.location.pathname;
  window.history.replaceState(null, "", nextUrl);
  window.dispatchEvent(new Event(FILTER_EVENT));
}

export function PostFilterList({
  posts,
  phases,
  moduleCodes,
}: PostFilterListProps) {
  const search = useSyncExternalStore(
    subscribeToSearch,
    getSearchSnapshot,
    getServerSearchSnapshot,
  );

  const { selectedPhase, query } = useMemo(() => {
    const params = new URLSearchParams(search);
    const phaseParam = params.get("phase");
    const validPhase =
      phaseParam && phases.some((p) => p.id === phaseParam)
        ? phaseParam
        : "all";
    return {
      selectedPhase: validPhase,
      query: params.get("q") ?? "",
    };
  }, [search, phases]);

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedPhase !== "all" && post.phase !== selectedPhase) {
        return false;
      }
      if (normalizedQuery.length > 0) {
        const haystack =
          `${post.title} ${post.summary} ${post.source} ${post.moduleId} ${post.tags.join(" ")}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }, [posts, selectedPhase, query]);

  const hasFilters = selectedPhase !== "all" || query.trim().length > 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <label className="relative flex-1 min-w-0">
          <span className="sr-only">Search notes</span>
          <Search
            className="w-4 h-4 text-[#71717a] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            name="q"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) =>
              updateQueryParams(selectedPhase, event.target.value)
            }
            placeholder="Search notes…"
            className="w-full rounded-md border border-zinc-800 bg-[#111113] pl-9 pr-3 py-1.5 text-sm text-[#f4f4f5] placeholder:text-[#71717a] focus-visible:border-sky-500/70"
          />
        </label>

        <div className="flex flex-wrap items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => updateQueryParams("all", query)}
            aria-pressed={selectedPhase === "all"}
            className={`px-2 py-1 rounded font-mono text-xs transition-colors cursor-pointer ${
              selectedPhase === "all"
                ? "bg-zinc-100 text-zinc-950 font-medium"
                : "text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-zinc-900"
            }`}
          >
            All
          </button>
          {phases.map((phase) => (
            <button
              key={phase.id}
              type="button"
              onClick={() => updateQueryParams(phase.id, query)}
              aria-pressed={selectedPhase === phase.id}
              className={`px-2 py-1 rounded font-mono text-xs transition-colors cursor-pointer ${
                selectedPhase === phase.id
                  ? "bg-zinc-100 text-zinc-950 font-medium"
                  : "text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-zinc-900"
              }`}
            >
              {phase.label}
            </button>
          ))}
          {hasFilters ? (
            <button
              type="button"
              onClick={() => updateQueryParams("all", "")}
              aria-label="Reset filters"
              className="inline-flex items-center gap-1 px-2 py-1 rounded font-mono text-xs text-[#71717a] hover:text-[#f4f4f5] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          ) : null}
        </div>
      </div>

      <p className="font-mono text-xs tabular-nums text-[#71717a]">
        {filtered.length} of {posts.length}{" "}
        {posts.length === 1 ? "note" : "notes"}
      </p>

      {filtered.length === 0 ? (
        <p className="text-sm text-[#a1a1aa] py-6 border-t border-zinc-800/70">
          No notes match this filter.
        </p>
      ) : (
        <ul className="divide-y divide-zinc-800/70 border-y border-zinc-800/70">
          {filtered.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/posts/${post.slug}`}
                className="group block py-3.5 space-y-1 hover:bg-zinc-900/40 -mx-2 px-2 rounded transition-colors"
              >
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-[#71717a]">
                  <span>{formatDate(post.date)}</span>
                  <span>·</span>
                  <span translate="no" className="text-zinc-300">
                    {moduleCodes[post.moduleId] ?? post.moduleId}
                  </span>
                  <span>·</span>
                  <span>{post.readingMinutes} min</span>
                </div>

                <h2 className="text-sm sm:text-base font-medium text-[#f4f4f5] group-hover:text-sky-400 transition-colors">
                  {post.title}
                </h2>

                {post.summary ? (
                  <p className="text-xs sm:text-sm text-[#a1a1aa] line-clamp-2 leading-relaxed">
                    {post.summary}
                  </p>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
