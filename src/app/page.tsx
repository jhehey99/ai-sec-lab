import Link from "next/link";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import {
  PHASES,
  type ModuleStatus,
  getCurriculumStats,
  getModulesByPhase,
  getNextLab,
} from "@/data/curriculum";
import { formatDate } from "@/lib/format";
import { getAllPosts, type PostMeta } from "@/lib/posts";

const DOT_COLOR: Record<ModuleStatus, string> = {
  done: "bg-emerald-400",
  in_progress: "bg-amber-400",
  todo: "bg-zinc-600",
};

export default async function HomePage() {
  const posts = await getAllPosts();
  const stats = getCurriculumStats();
  const nextLab = getNextLab();

  const postsByModule = new Map<string, PostMeta[]>();
  for (const post of posts) {
    const existing = postsByModule.get(post.moduleId);
    if (existing) {
      existing.push(post);
    } else {
      postsByModule.set(post.moduleId, [post]);
    }
  }

  return (
    <div className="space-y-10">
      {/* Compact Header */}
      <header className="space-y-1.5 border-b border-zinc-800/80 pb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f4f4f5]">
          AI &amp; Security Lab
        </h1>
        <p className="font-mono text-xs tabular-nums text-[#a1a1aa]">
          {stats.doneLabs}/{stats.totalLabs} completed · {posts.length}{" "}
          {posts.length === 1 ? "note" : "notes"}
        </p>
      </header>

      {/* Single Clear Action */}
      {nextLab ? (
        <section
          aria-label="Up next"
          className="rounded-lg border border-zinc-800/90 border-l-2 border-l-sky-400 bg-[#111113] p-4 sm:p-5 space-y-3"
        >
          <p className="font-mono text-xs text-sky-400">
            UP NEXT · <span translate="no">{nextLab.module.code}</span> ·{" "}
            {nextLab.module.title}
          </p>
          <h2 className="text-base sm:text-lg font-medium text-[#f4f4f5]">
            {nextLab.lab.title}
          </h2>
          <div>
            <a
              href={nextLab.lab.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-3.5 py-2 text-xs sm:text-sm font-medium text-zinc-950 hover:bg-white transition-colors"
            >
              Start learning
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </section>
      ) : null}

      {/* 4-Phase Track */}
      <div className="space-y-9">
        {PHASES.map((phase) => {
          const modules = getModulesByPhase(phase.id);
          const phaseTotal = modules.reduce((sum, m) => sum + m.labs.length, 0);
          const phaseDone = modules.reduce(
            (sum, m) => sum + m.labs.filter((l) => l.done).length,
            0,
          );

          return (
            <section key={phase.id} id={phase.id} className="space-y-2.5 scroll-mt-20">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-base sm:text-lg font-semibold text-[#f4f4f5]">
                  <span className="font-mono text-xs tabular-nums text-[#71717a] mr-2">
                    0{phase.order}
                  </span>
                  {phase.title}
                </h2>
                <span className="font-mono text-xs tabular-nums text-[#71717a] shrink-0">
                  {phaseDone}/{phaseTotal}
                </span>
              </div>

              <div className="divide-y divide-zinc-800/70 border-y border-zinc-800/70">
                {modules.map((mod) => {
                  const doneLabs = mod.labs.filter((lab) => lab.done).length;
                  const modulePosts = postsByModule.get(mod.id) ?? [];

                  return (
                    <details
                      key={mod.id}
                      id={mod.id}
                      open={mod.status === "in_progress"}
                      className="group scroll-mt-20"
                    >
                      <summary className="flex items-center justify-between gap-4 py-3 -mx-2 px-2 rounded cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden hover:bg-zinc-900/40 transition-colors">
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
                          <ChevronRight
                            className="w-3.5 h-3.5 text-[#71717a] shrink-0 transition-transform group-open:rotate-90"
                            aria-hidden="true"
                          />
                          <span
                            className={`h-1.5 w-1.5 rounded-full shrink-0 ${DOT_COLOR[mod.status]}`}
                            aria-hidden="true"
                          />
                          <span
                            translate="no"
                            className="font-mono text-xs text-[#a1a1aa] shrink-0 w-9"
                          >
                            {mod.code}
                          </span>
                          <span className="text-sm text-[#f4f4f5] truncate">
                            {mod.title}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-[#a1a1aa] shrink-0">
                          <span>
                            {doneLabs}/{mod.labs.length}
                          </span>
                          {modulePosts.length > 0 ? (
                            <span className="text-sky-400">
                              · {modulePosts.length}{" "}
                              {modulePosts.length === 1 ? "note" : "notes"}
                            </span>
                          ) : null}
                        </div>
                      </summary>

                      <div className="pb-4 pl-6 pr-1 space-y-3">
                        <ol className="divide-y divide-zinc-800/50">
                          {mod.labs.map((lab, idx) => (
                            <li key={lab.url}>
                              <a
                                href={lab.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/lab flex items-center justify-between gap-3 py-2 text-sm hover:text-sky-400 transition-colors"
                              >
                                <span className="flex items-baseline gap-2.5 min-w-0">
                                  {lab.done ? (
                                    <Check
                                      className="w-3.5 h-3.5 text-emerald-400 shrink-0 self-center"
                                      aria-label="Completed"
                                    />
                                  ) : (
                                    <span className="font-mono text-xs tabular-nums text-[#71717a] w-4 shrink-0">
                                      {idx + 1}.
                                    </span>
                                  )}
                                  <span
                                    className={
                                      lab.done
                                        ? "text-[#71717a] line-through decoration-zinc-700"
                                        : "text-zinc-200 group-hover/lab:text-sky-400"
                                    }
                                  >
                                    {lab.title}
                                  </span>
                                </span>
                                <ArrowUpRight
                                  className="w-3.5 h-3.5 text-[#71717a] group-hover/lab:text-sky-400 shrink-0"
                                  aria-hidden="true"
                                />
                              </a>
                            </li>
                          ))}
                        </ol>

                        {modulePosts.length > 0 ? (
                          <div className="border-t border-zinc-800/60 pt-2.5 space-y-1.5">
                            <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
                              Notes
                            </p>
                            <ul className="space-y-1">
                              {modulePosts.map((post) => (
                                <li key={post.slug}>
                                  <Link
                                    href={`/posts/${post.slug}`}
                                    className="flex items-baseline justify-between gap-3 py-1 text-sm text-sky-400 hover:text-sky-300 transition-colors"
                                  >
                                    <span className="min-w-0 truncate">
                                      {post.title}
                                    </span>
                                    <span className="font-mono text-xs tabular-nums text-[#71717a] shrink-0">
                                      {formatDate(post.date)}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                      </div>
                    </details>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
