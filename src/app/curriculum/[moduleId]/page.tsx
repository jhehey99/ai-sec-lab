import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckSquare, Square } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { StatusBadge } from "@/components/status-badge";
import { MODULES, getModuleById, getPhaseById } from "@/data/curriculum";
import { formatDate } from "@/lib/format";
import { getPostsByModule } from "@/lib/posts";

interface ModulePageProps {
  params: Promise<{ moduleId: string }>;
}

export function generateStaticParams() {
  return MODULES.map((mod) => ({ moduleId: mod.id }));
}

export async function generateMetadata({
  params,
}: ModulePageProps): Promise<Metadata> {
  const { moduleId } = await params;
  const mod = getModuleById(moduleId);
  if (!mod) {
    return { title: "Module Not Found" };
  }
  return {
    title: `${mod.code}: ${mod.title}`,
    description: mod.summary,
  };
}

export default async function ModuleDetailPage({ params }: ModulePageProps) {
  const { moduleId } = await params;
  const mod = getModuleById(moduleId);
  if (!mod) notFound();

  const phase = getPhaseById(mod.phaseId);
  const posts = await getPostsByModule(mod.id);
  const doneLabs = mod.labs.filter((lab) => lab.done).length;
  const newPostCommand = `npm run new-post -- --module ${mod.id} --title "Your Note Title"`;

  return (
    <div className="space-y-9">
      <header className="space-y-3 border-b border-zinc-800/80 pb-6">
        <Link
          href="/curriculum"
          className="inline-flex items-center gap-1 font-mono text-xs text-[#a1a1aa] hover:text-sky-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Track
        </Link>

        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[#a1a1aa]">
          <span translate="no" className="text-zinc-200">
            {mod.code}
          </span>
          {phase ? (
            <>
              <span>·</span>
              <span>{phase.label}</span>
            </>
          ) : null}
          <span>·</span>
          <StatusBadge status={mod.status} />
        </div>

        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f4f4f5]">
          {mod.title}
        </h1>
        <p className="text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
          {mod.summary}
        </p>

        <p className="border-l-2 border-zinc-700 pl-3 text-sm text-zinc-300 leading-relaxed">
          <span className="font-mono text-xs uppercase tracking-wider text-[#71717a] mr-2">
            Goal
          </span>
          {mod.deliverable}
        </p>
      </header>

      {/* Checklist */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#a1a1aa]">
            Checklist
          </h2>
          <span className="font-mono text-xs tabular-nums text-[#a1a1aa]">
            {doneLabs}/{mod.labs.length}
          </span>
        </div>

        <ul className="space-y-2.5">
          {mod.labs.map((lab) => (
            <li
              key={lab.title}
              className="flex items-start gap-2.5 text-sm leading-relaxed"
            >
              {lab.done ? (
                <CheckSquare
                  className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              ) : (
                <Square
                  className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              )}
              <span
                className={
                  lab.done
                    ? "text-[#71717a] line-through decoration-zinc-700"
                    : "text-[#f4f4f5]"
                }
              >
                {lab.title}
              </span>
            </li>
          ))}
        </ul>

        <p className="text-xs text-[#71717a]">
          Edit checkmarks in{" "}
          <code translate="no" className="font-mono text-[#a1a1aa]">
            src/data/curriculum.ts
          </code>
          .
        </p>
      </section>

      {/* Linked Notes */}
      <section className="space-y-3">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#a1a1aa] tabular-nums">
          Notes ({posts.length})
        </h2>

        {posts.length === 0 ? (
          <p className="text-sm text-[#71717a]">
            No notes yet for <span translate="no">{mod.code}</span>.
          </p>
        ) : (
          <ul className="divide-y divide-zinc-800/70 border-y border-zinc-800/70">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/posts/${post.slug}`}
                  className="group block py-3 space-y-1 hover:bg-zinc-900/40 -mx-2 px-2 rounded transition-colors"
                >
                  <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-[#71717a]">
                    <span>{formatDate(post.date)}</span>
                    <span>·</span>
                    <span>{post.readingMinutes} min</span>
                  </div>
                  <p className="text-sm sm:text-base font-medium text-[#f4f4f5] group-hover:text-sky-400 transition-colors">
                    {post.title}
                  </p>
                  {post.summary ? (
                    <p className="text-xs sm:text-sm text-[#a1a1aa] line-clamp-2">
                      {post.summary}
                    </p>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Resources */}
      <section className="space-y-3">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#a1a1aa]">
          Resources
        </h2>
        <ul className="space-y-2">
          {mod.resources.map((resource) => (
            <li key={resource.url}>
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-sky-400 hover:text-sky-300 transition-colors"
              >
                <span>{resource.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* New Note CLI */}
      <section className="space-y-2">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#a1a1aa]">
          New Note
        </h2>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-lg border border-zinc-800 bg-[#111113] px-3 py-2">
          <code
            translate="no"
            className="font-mono text-xs text-zinc-200 overflow-x-auto whitespace-nowrap min-w-0"
          >
            {newPostCommand}
          </code>
          <CopyButton text={newPostCommand} />
        </div>
      </section>
    </div>
  );
}
