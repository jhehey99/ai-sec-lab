import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Flame,
  Layers,
} from "lucide-react";
import { ProgressBar } from "@/components/progress-bar";
import { StatusBadge } from "@/components/status-badge";
import {
  PHASES,
  getCurriculumStats,
  getModuleById,
  getModulesByPhase,
} from "@/data/curriculum";
import { getAllPosts } from "@/lib/posts";

export default async function HomePage() {
  const posts = await getAllPosts();
  const stats = getCurriculumStats();
  const latestPosts = posts.slice(0, 4);
  const activeModule = stats.activeModule;
  const activeLabsDone = activeModule.labs.filter((lab) => lab.done).length;
  const activeLabPct =
    activeModule.labs.length > 0
      ? Math.round((activeLabsDone / activeModule.labs.length) * 100)
      : 0;

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#27272a] bg-[#111113] px-3 py-1 font-mono text-[11px] text-[#a1a1aa]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>Track: AI Product &amp; Cloud Security</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#f4f4f5] max-w-3xl">
          JP&apos;s AI &amp; Security Lab
        </h1>
        <p className="text-base text-[#a1a1aa] max-w-2xl leading-relaxed">
          Senior SWE (6+ years .NET, Azure, distributed systems &amp; AI agents)
          learning in public via PortSwigger Web Security Academy, Azure
          CloudSec, and Agentic Security — formatted as{" "}
          <span className="text-[#f4f4f5]">
            Break → Root Cause → Production Fix
          </span>{" "}
          field notes.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href="/curriculum"
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 hover:bg-white transition-colors"
          >
            View Curriculum
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/posts"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272a] bg-[#111113] px-4 py-2 text-sm font-medium text-[#f4f4f5] hover:border-sky-500/50 transition-colors"
          >
            Read Writeups
          </Link>
        </div>
      </section>

      {/* KPIs */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl border border-[#27272a] bg-[#111113] p-4 space-y-2">
          <div className="flex items-center justify-between text-[#a1a1aa]">
            <span className="font-mono text-[11px] uppercase tracking-wider">
              Modules Done
            </span>
            <Layers className="w-4 h-4 text-emerald-400" aria-hidden="true" />
          </div>
          <p className="font-mono text-2xl font-semibold text-[#f4f4f5]">
            {stats.doneModules}
            <span className="text-sm text-[#71717a] font-normal">
              /{stats.totalModules}
            </span>
          </p>
          <ProgressBar
            value={stats.moduleProgressPct}
            label="Completed modules"
            tone="emerald"
          />
        </div>

        <div className="rounded-xl border border-[#27272a] bg-[#111113] p-4 space-y-2">
          <div className="flex items-center justify-between text-[#a1a1aa]">
            <span className="font-mono text-[11px] uppercase tracking-wider">
              Active Focus
            </span>
            <Flame className="w-4 h-4 text-amber-400" aria-hidden="true" />
          </div>
          <p className="font-mono text-2xl font-semibold text-[#f4f4f5]">
            {activeModule.code}
          </p>
          <p className="text-xs text-[#a1a1aa] truncate">
            {stats.inProgressModules} module in progress
          </p>
        </div>

        <div className="rounded-xl border border-[#27272a] bg-[#111113] p-4 space-y-2">
          <div className="flex items-center justify-between text-[#a1a1aa]">
            <span className="font-mono text-[11px] uppercase tracking-wider">
              Lab Checklist
            </span>
            <CheckCircle2
              className="w-4 h-4 text-sky-400"
              aria-hidden="true"
            />
          </div>
          <p className="font-mono text-2xl font-semibold text-[#f4f4f5]">
            {stats.doneLabs}
            <span className="text-sm text-[#71717a] font-normal">
              /{stats.totalLabs}
            </span>
          </p>
          <ProgressBar
            value={stats.labProgressPct}
            label="Completed lab checklist items"
          />
        </div>

        <div className="rounded-xl border border-[#27272a] bg-[#111113] p-4 space-y-2">
          <div className="flex items-center justify-between text-[#a1a1aa]">
            <span className="font-mono text-[11px] uppercase tracking-wider">
              Writeups
            </span>
            <BookOpen className="w-4 h-4 text-sky-400" aria-hidden="true" />
          </div>
          <p className="font-mono text-2xl font-semibold text-[#f4f4f5]">
            {posts.length}
          </p>
          <p className="text-xs text-[#a1a1aa]">Published lab notes</p>
        </div>
      </section>

      {/* Current Focus */}
      <section className="rounded-xl border border-amber-500/30 bg-[#111113] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs text-amber-400 font-semibold">
              CURRENT FOCUS · {activeModule.code}
            </span>
            <StatusBadge status={activeModule.status} />
          </div>
          <span className="font-mono text-xs text-[#a1a1aa]">
            {activeLabsDone}/{activeModule.labs.length} labs done
          </span>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-lg sm:text-xl font-semibold text-[#f4f4f5]">
            {activeModule.title}
          </h2>
          <p className="text-sm text-[#a1a1aa] max-w-3xl leading-relaxed">
            {activeModule.summary}
          </p>
        </div>

        <ProgressBar
          value={activeLabPct}
          label="Active module lab progress"
          tone="amber"
        />

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href={`/curriculum/${activeModule.id}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272a] bg-[#09090b] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#f4f4f5] hover:border-sky-500/50 transition-colors"
          >
            Open Module Checklist
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          {activeModule.resources[0] ? (
            <a
              href={activeModule.resources[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3.5 py-2 text-xs sm:text-sm font-medium text-sky-300 hover:bg-sky-500/15 transition-colors"
            >
              Launch {activeModule.resources[0].label}
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </section>

      {/* 4-Phase Overview */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight text-[#f4f4f5]">
            4-Phase Track
          </h2>
          <Link
            href="/curriculum"
            className="font-mono text-xs text-sky-400 hover:text-sky-300 transition-colors"
          >
            Full roadmap →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {PHASES.map((phase) => {
            const phaseModules = getModulesByPhase(phase.id);
            const phaseDone = phaseModules.filter(
              (m) => m.status === "done",
            ).length;
            const phaseLabsTotal = phaseModules.reduce(
              (sum, m) => sum + m.labs.length,
              0,
            );
            const phaseLabsDone = phaseModules.reduce(
              (sum, m) => sum + m.labs.filter((l) => l.done).length,
              0,
            );
            const pct =
              phaseLabsTotal > 0
                ? Math.round((phaseLabsDone / phaseLabsTotal) * 100)
                : 0;
            const hasInProgress = phaseModules.some(
              (m) => m.status === "in_progress",
            );

            return (
              <Link
                key={phase.id}
                href={`/curriculum#${phase.id}`}
                className="group rounded-xl border border-[#27272a] bg-[#111113] p-5 hover:border-sky-500/40 transition-colors flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span
                    className={
                      hasInProgress ? "text-amber-400" : "text-[#a1a1aa]"
                    }
                  >
                    {phase.label.toUpperCase()} · {phase.duration}
                  </span>
                  <span className="text-[#71717a]">
                    {phaseDone}/{phaseModules.length} modules
                  </span>
                </div>

                <h3 className="text-base font-semibold text-[#f4f4f5] group-hover:text-sky-400 transition-colors">
                  {phase.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed flex-1">
                  {phase.summary}
                </p>

                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between font-mono text-[11px] text-[#71717a]">
                    <span>Lab checklist</span>
                    <span>
                      {phaseLabsDone}/{phaseLabsTotal}
                    </span>
                  </div>
                  <ProgressBar
                    value={pct}
                    label={`${phase.label} lab progress`}
                    tone={hasInProgress ? "amber" : "sky"}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Latest Writeups */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight text-[#f4f4f5]">
            Latest Writeups
          </h2>
          <Link
            href="/posts"
            className="font-mono text-xs text-sky-400 hover:text-sky-300 transition-colors"
          >
            All writeups →
          </Link>
        </div>

        <div className="grid gap-3">
          {latestPosts.map((post) => {
            const linkedModule = getModuleById(post.moduleId);
            return (
              <Link
                key={post.slug}
                href={`/posts/${post.slug}`}
                className="group rounded-xl border border-[#27272a] bg-[#111113] p-5 hover:border-sky-500/40 transition-colors"
              >
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#a1a1aa] mb-1.5">
                  <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-200">
                    {linkedModule?.code ?? post.moduleId}
                  </span>
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readingMinutes} min read</span>
                </div>
                <h3 className="text-base font-semibold text-[#f4f4f5] group-hover:text-sky-400 transition-colors">
                  {post.title}
                </h3>
                {post.summary ? (
                  <p className="mt-1 text-sm text-[#a1a1aa] leading-relaxed">
                    {post.summary}
                  </p>
                ) : null}
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
