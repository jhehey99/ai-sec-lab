import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckSquare,
  Square,
  Terminal,
} from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { ProgressBar } from "@/components/progress-bar";
import { StatusBadge } from "@/components/status-badge";
import { MODULES, getModuleById, getPhaseById } from "@/data/curriculum";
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
  const pct =
    mod.labs.length > 0 ? Math.round((doneLabs / mod.labs.length) * 100) : 0;

  const newPostCommand = `npm run new-post -- --module ${mod.id} --title "Your Lab Note Title"`;

  return (
    <div className="space-y-8">
      <div className="space-y-4 border-b border-[#27272a] pb-6">
        <Link
          href="/curriculum"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#a1a1aa] hover:text-sky-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Back to Curriculum
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs font-semibold text-zinc-200 bg-zinc-800 px-2 py-0.5 rounded">
            {mod.code}
          </span>
          {phase ? (
            <span className="font-mono text-xs text-[#a1a1aa]">
              {phase.label} · {phase.duration}
            </span>
          ) : null}
          <StatusBadge status={mod.status} />
        </div>

        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f4f4f5]">
          {mod.title}
        </h1>
        <p className="text-sm sm:text-base text-[#a1a1aa] leading-relaxed max-w-3xl">
          {mod.summary}
        </p>

        <div className="rounded-lg border border-[#27272a] bg-[#111113] p-4 max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717a] mb-1">
            Module Deliverable
          </p>
          <p className="text-sm text-[#f4f4f5]">{mod.deliverable}</p>
        </div>
      </div>

      {/* Checklist + Resources */}
      <div className="grid lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 rounded-xl border border-[#27272a] bg-[#111113] p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-[#f4f4f5]">
              Lab Checklist
            </h2>
            <span className="font-mono text-xs text-[#a1a1aa]">
              {doneLabs}/{mod.labs.length} done
            </span>
          </div>

          <ProgressBar
            value={pct}
            label="Module lab completion"
            tone={
              mod.status === "done"
                ? "emerald"
                : mod.status === "in_progress"
                  ? "amber"
                  : "sky"
            }
          />

          <ul className="space-y-2.5 pt-1">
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
                    className="w-4 h-4 text-[#71717a] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={
                    lab.done
                      ? "text-[#a1a1aa] line-through decoration-zinc-600"
                      : "text-[#f4f4f5]"
                  }
                >
                  {lab.title}
                </span>
              </li>
            ))}
          </ul>

          <p className="text-xs text-[#71717a] pt-2 border-t border-[#27272a]">
            Update checkmarks and status in{" "}
            <code className="font-mono text-[#a1a1aa]">
              src/data/curriculum.ts
            </code>{" "}
            as you complete labs.
          </p>
        </section>

        <section className="rounded-xl border border-[#27272a] bg-[#111113] p-5 space-y-4">
          <h2 className="text-base font-semibold text-[#f4f4f5]">
            Official Resources
          </h2>
          <ul className="space-y-2">
            {mod.resources.map((resource) => (
              <li key={resource.url}>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-2 rounded-lg border border-[#27272a] bg-[#09090b] px-3 py-2.5 text-sm text-[#e4e4e7] hover:border-sky-500/50 hover:text-sky-300 transition-colors"
                >
                  <span>{resource.label}</span>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0 mt-0.5 text-[#71717a]"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Scaffold CLI */}
      <section className="rounded-xl border border-[#27272a] bg-[#111113] p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#f4f4f5]">
          <Terminal className="w-4 h-4 text-sky-400" aria-hidden="true" />
          <span>Scaffold a Writeup for {mod.code}</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-[#27272a] bg-[#09090b] px-3.5 py-2.5">
          <code className="font-mono text-xs text-sky-300 overflow-x-auto whitespace-nowrap">
            {newPostCommand}
          </code>
          <CopyButton text={newPostCommand} />
        </div>
      </section>

      {/* Linked Writeups */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-[#f4f4f5]">
            Linked Writeups ({posts.length})
          </h2>
          <Link
            href="/workflow"
            className="font-mono text-xs text-sky-400 hover:text-sky-300 transition-colors"
          >
            Writing workflow →
          </Link>
        </div>

        {posts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#27272a] bg-[#111113] p-6 text-sm text-[#a1a1aa]">
            No writeups published for this module yet. Run the command above
            after finishing your first lab.
          </div>
        ) : (
          <div className="grid gap-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/posts/${post.slug}`}
                className="group rounded-xl border border-[#27272a] bg-[#111113] p-5 hover:border-sky-500/40 transition-colors"
              >
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#a1a1aa] mb-1.5">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readingMinutes} min read</span>
                  <span>·</span>
                  <span>{post.source}</span>
                </div>
                <h3 className="text-base font-semibold text-[#f4f4f5] group-hover:text-sky-400 transition-colors">
                  {post.title}
                </h3>
                {post.summary ? (
                  <p className="mt-1 text-sm text-[#a1a1aa]">{post.summary}</p>
                ) : null}
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
