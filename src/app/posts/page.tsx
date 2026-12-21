import type { Metadata } from "next";
import { PostFilterList } from "@/components/post-filter-list";
import { MODULES, PHASES } from "@/data/curriculum";
import { getAllPosts, getAllTags } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writeups",
  description:
    "Hands-on lab writeups mapped to PortSwigger, Azure CloudSec, and AI/Agentic Security modules.",
};

export default async function PostsPage() {
  const [posts, tags] = await Promise.all([getAllPosts(), getAllTags()]);
  const phaseOptions = PHASES.map((phase) => ({
    id: phase.id,
    label: phase.label,
  }));
  const moduleCodes = Object.fromEntries(MODULES.map((m) => [m.id, m.code]));

  return (
    <div className="space-y-8">
      <header className="space-y-2 border-b border-[#27272a] pb-6">
        <p className="font-mono text-xs uppercase tracking-wider text-sky-400">
          Lab Notes
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#f4f4f5]">
          Writeups
        </h1>
        <p className="text-sm sm:text-base text-[#a1a1aa] max-w-2xl">
          Filter by phase, tag, or keyword. Every post captures what broke, the
          root cause, the .NET/Azure fix, and the AI/agentic twist.
        </p>
      </header>

      <PostFilterList
        posts={posts}
        phases={phaseOptions}
        tags={tags}
        moduleCodes={moduleCodes}
      />
    </div>
  );
}
