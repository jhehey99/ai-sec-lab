import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { ProgressBar } from "@/components/progress-bar";
import { StatusBadge } from "@/components/status-badge";
import {
  PHASES,
  getCurriculumStats,
  getModulesByPhase,
} from "@/data/curriculum";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Curriculum",
  description:
    "4-phase AI & Security learning roadmap tailored for Senior .NET/Azure engineers.",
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
      <header className="space-y-3 border-b border-[#27272a] pb-6">
        <p className="font-mono text-xs uppercase tracking-wider text-sky-400">
          4-Phase Roadmap
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#f4f4f5]">
          Curriculum
        </h1>
        <p className="text-sm sm:text-base text-[#a1a1aa] max-w-2xl leading-relaxed">
          Every module maps directly to industry standards (PortSwigger, OWASP,
          Azure Security, MITRE ATLAS, NIST AI RMF) and requires a hands-on lab
          or writeup before marking it done.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-[#a1a1aa]">
          <span>
            Modules:{" "}
            <strong className="text-[#f4f4f5]">
              {stats.doneModules}/{stats.totalModules}
            </strong>
          </span>
          <span>
            Labs:{" "}
            <strong className="text-[#f4f4f5]">
              {stats.doneLabs}/{stats.totalLabs}
            </strong>
          </span>
          <span>
            Writeups: <strong className="text-[#f4f4f5]">{posts.length}</strong>
          </span>
        </div>
      </header>

      <div className="space-y-12">
        {PHASES.map((phase) => {
          const modules = getModulesByPhase(phase.id);
          return (
            <section
              key={phase.id}
              id={phase.id}
              className="space-y-4 scroll-mt-20"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#a1a1aa]">
                  <span className="text-sky-400 font-semibold">
                    {phase.label.toUpperCase()}
                  </span>
                  <span>·</span>
                  <span>{phase.duration}</span>
                </div>
                <h2 className="text-xl font-semibold text-[#f4f4f5]">
                  {phase.title}
                </h2>
                <p className="text-sm text-[#a1a1aa] max-w-3xl">
                  {phase.summary}
                </p>
              </div>

              <div className="grid gap-3">
                {modules.map((mod) => {
                  const doneLabs = mod.labs.filter((lab) => lab.done).length;
                  const pct =
                    mod.labs.length > 0
                      ? Math.round((doneLabs / mod.labs.length) * 100)
                      : 0;
                  const writeupCount = postCountByModule.get(mod.id) ?? 0;

                  return (
                    <Link
                      key={mod.id}
                      href={`/curriculum/${mod.id}`}
                      className="group rounded-xl border border-[#27272a] bg-[#111113] p-5 hover:border-sky-500/40 transition-colors space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-semibold text-zinc-200 bg-zinc-800 px-2 py-0.5 rounded">
                            {mod.code}
                          </span>
                          <StatusBadge status={mod.status} />
                        </div>

                        <div className="flex items-center gap-3 font-mono text-xs text-[#a1a1aa]">
                          <span>
                            {doneLabs}/{mod.labs.length} labs
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <FileText
                              className="w-3.5 h-3.5"
                              aria-hidden="true"
                            />
                            {writeupCount}
                          </span>
                          <ArrowRight
                            className="w-4 h-4 text-[#71717a] group-hover:text-sky-400 transition-colors"
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h3 className="text-base font-semibold text-[#f4f4f5] group-hover:text-sky-400 transition-colors">
                          {mod.title}
                        </h3>
                        <p className="text-sm text-[#a1a1aa] leading-relaxed">
                          {mod.summary}
                        </p>
                      </div>

                      <ProgressBar
                        value={pct}
                        label={`${mod.code} lab checklist progress`}
                        tone={
                          mod.status === "done"
                            ? "emerald"
                            : mod.status === "in_progress"
                              ? "amber"
                              : "sky"
                        }
                      />
                    </Link>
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
