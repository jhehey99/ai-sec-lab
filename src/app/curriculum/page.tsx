import type { Metadata } from "next";
import Link from "next/link";
import {
  PHASES,
  type ModuleStatus,
  getCurriculumStats,
  getModulesByPhase,
} from "@/data/curriculum";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Track",
  description:
    "4-phase AI & Security learning track tailored for Senior .NET/Azure engineers.",
};

const DOT_COLOR: Record<ModuleStatus, string> = {
  done: "bg-emerald-400",
  in_progress: "bg-amber-400",
  todo: "bg-zinc-600",
};

export default async function CurriculumPage() {
  const posts = await getAllPosts();
  const stats = getCurriculumStats();

  const postCountByModule = new Map<string, number>();
  for (const post of posts) {
    postCountByModule.set(
      post.moduleId,
      (postCountByModule.get(post.moduleId) ?? 0) + 1,
    );
  }

  return (
    <div className="space-y-10">
      <header className="space-y-2 border-b border-zinc-800/80 pb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f4f4f5]">
          Track
        </h1>
        <p className="font-mono text-xs tabular-nums text-[#a1a1aa]">
          {stats.doneModules}/{stats.totalModules} modules · {stats.doneLabs}/
          {stats.totalLabs} labs · {posts.length}{" "}
          {posts.length === 1 ? "note" : "notes"}
        </p>
      </header>

      <div className="space-y-10">
        {PHASES.map((phase) => {
          const modules = getModulesByPhase(phase.id);
          return (
            <section
              key={phase.id}
              id={phase.id}
              className="space-y-2.5 scroll-mt-20"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-base sm:text-lg font-semibold text-[#f4f4f5]">
                  <span className="font-mono text-xs tabular-nums text-[#71717a] mr-2">
                    0{phase.order}
                  </span>
                  {phase.title}
                </h2>
                <span className="font-mono text-xs text-[#71717a]">
                  {phase.duration}
                </span>
              </div>

              <ul className="divide-y divide-zinc-800/70 border-y border-zinc-800/70">
                {modules.map((mod) => {
                  const doneLabs = mod.labs.filter((lab) => lab.done).length;
                  const noteCount = postCountByModule.get(mod.id) ?? 0;

                  return (
                    <li key={mod.id}>
                      <Link
                        href={`/curriculum/${mod.id}`}
                        className="group flex items-center justify-between gap-4 py-3 hover:bg-zinc-900/40 -mx-2 px-2 rounded transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0 flex-1">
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
                          <span className="text-sm text-[#f4f4f5] group-hover:text-sky-400 transition-colors truncate">
                            {mod.title}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-[#a1a1aa] shrink-0">
                          <span>
                            {doneLabs}/{mod.labs.length}
                          </span>
                          {noteCount > 0 ? (
                            <span className="text-sky-400">
                              · {noteCount} {noteCount === 1 ? "note" : "notes"}
                            </span>
                          ) : null}
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
