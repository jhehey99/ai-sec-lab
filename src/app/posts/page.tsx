import type { Metadata } from "next";
import { PostFilterList } from "@/components/post-filter-list";
import { MODULES, PHASES } from "@/data/curriculum";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Skimmable lab notes mapped to PortSwigger, Azure CloudSec, and AI/Agentic Security.",
};

export default async function PostsPage() {
  const posts = await getAllPosts();
  const phaseOptions = PHASES.map((phase) => ({
    id: phase.id,
    label: `P${phase.order}`,
  }));
  const moduleCodes = Object.fromEntries(MODULES.map((m) => [m.id, m.code]));

  return (
    <div className="space-y-6">
      <header className="space-y-1.5 border-b border-zinc-800/80 pb-5">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f4f4f5]">
          Notes
        </h1>
        <p className="text-sm text-[#a1a1aa]">
          Break → Root Cause → Production Fix.
        </p>
      </header>

      <PostFilterList
        posts={posts}
        phases={phaseOptions}
        moduleCodes={moduleCodes}
      />
    </div>
  );
}
