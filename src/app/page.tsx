import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  PHASES,
  getCurriculumStats,
  getModuleById,
  getModulesByPhase,
} from "@/data/curriculum";
import { formatDate } from "@/lib/format";
import { getAllPosts } from "@/lib/posts";

export default async function HomePage() {
  const posts = await getAllPosts();
  const stats = getCurriculumStats();
  const latestPosts = posts.slice(0, 5);
  const activeModule = stats.activeModule;
  const activeLabsDone = activeModule.labs.filter((lab) => lab.done).length;
  const nextLab = activeModule.labs.find((lab) => !lab.done);

  return (
    <div className="space-y-10">
      {/* Compact Header */}
      <header className="space-y-2 border-b border-zinc-800/80 pb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f4f4f5]">
          AI &amp; Security Lab
        </h1>
        <p className="text-sm text-[#a1a1aa]">
          Break → Root Cause → Production Fix.
        </p>
        <p className="font-mono text-xs tabular-nums text-[#71717a] pt-1">
          {stats.doneModules}/{stats.totalModules} modules · {stats.doneLabs}/
          {stats.totalLabs} labs · {posts.length}{" "}
          {posts.length === 1 ? "note" : "notes"}
        </p>
      </header>

      {/* Now (Active Focus) */}
      <section className="border-l-2 border-amber-400/80 pl-4 py-0.5 space-y-1.5">
        <p className="font-mono text-xs tabular-nums text-amber-400">
          NOW · <span translate="no">{activeModule.code}</span> ·{" "}
          {activeLabsDone}/{activeModule.labs.length} labs
        </p>
        <h2 className="text-base sm:text-lg font-medium text-[#f4f4f5]">
          {activeModule.title}
        </h2>
        {nextLab ? (
          <p className="text-sm text-[#a1a1aa]">
            Next: <span className="text-zinc-300">{nextLab.title}</span>
          </p>
        ) : null}
        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-mono">
          <Link
            href={`/curriculum/${activeModule.id}`}
            className="inline-flex items-center gap-1 text-[#f4f4f5] hover:text-sky-400 transition-colors"
          >
            Checklist
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          {activeModule.resources[0] ? (
            <a
              href={activeModule.resources[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 transition-colors"
            >
              Open PortSwigger
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </section>

      {/* Latest Notes */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#a1a1aa]">
            Latest Notes
          </h2>
          <Link
            href="/posts"
            className="font-mono text-xs text-sky-400 hover:text-sky-300 transition-colors"
          >
            All notes →
          </Link>
        </div>

        <ul className="divide-y divide-zinc-800/70 border-y border-zinc-800/70">
          {latestPosts.map((post) => {
            const linkedModule = getModuleById(post.moduleId);
            return (
              <li key={post.slug}>
                <Link
                  href={`/posts/${post.slug}`}
                  className="group block py-3.5 space-y-1 hover:bg-zinc-900/40 -mx-2 px-2 rounded transition-colors"
                >
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-[#71717a]">
                    <span>{formatDate(post.date)}</span>
                    <span>·</span>
                    <span translate="no" className="text-zinc-300">
                      {linkedModule?.code ?? post.moduleId}
                    </span>
                    <span>·</span>
                    <span>{post.readingMinutes} min</span>
                  </div>
                  <p className="text-sm sm:text-base font-medium text-[#f4f4f5] group-hover:text-sky-400 transition-colors">
                    {post.title}
                  </p>
                  {post.summary ? (
                    <p className="text-xs sm:text-sm text-[#a1a1aa] line-clamp-2 leading-relaxed">
                      {post.summary}
                    </p>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 4-Phase Track */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#a1a1aa]">
            4-Phase Track
          </h2>
          <Link
            href="/curriculum"
            className="font-mono text-xs text-sky-400 hover:text-sky-300 transition-colors"
          >
            Full track →
          </Link>
        </div>

        <ul className="divide-y divide-zinc-800/70 border-y border-zinc-800/70">
          {PHASES.map((phase) => {
            const phaseModules = getModulesByPhase(phase.id);
            const phaseLabsTotal = phaseModules.reduce(
              (sum, m) => sum + m.labs.length,
              0,
            );
            const phaseLabsDone = phaseModules.reduce(
              (sum, m) => sum + m.labs.filter((l) => l.done).length,
              0,
            );
            const isActive = phaseModules.some(
              (m) => m.status === "in_progress",
            );

            return (
              <li key={phase.id}>
                <Link
                  href={`/curriculum#${phase.id}`}
                  className="group flex items-baseline justify-between gap-4 py-3 hover:bg-zinc-900/40 -mx-2 px-2 rounded transition-colors"
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        isActive ? "text-amber-400" : "text-[#71717a]"
                      }`}
                    >
                      0{phase.order}
                    </span>
                    <span className="text-sm text-[#f4f4f5] group-hover:text-sky-400 transition-colors truncate">
                      {phase.title}
                    </span>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#a1a1aa] shrink-0">
                    {phaseLabsDone}/{phaseLabsTotal} labs
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
