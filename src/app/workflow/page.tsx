import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { CopyButton } from "@/components/copy-button";

export const metadata: Metadata = {
  title: "Workflow",
  description: "3-step lab loop: break, debrief, scaffold, and git push.",
};

const NEW_POST_CMD =
  'npm run new-post -- --module p1-auth-access --title "PortSwigger: IDOR Lab"';

const STEPS = [
  {
    num: "01",
    title: "Break a lab first",
    detail:
      "Try a PortSwigger, Azure, or AI attack lab. Keep the raw request, payload, and what surprised you.",
  },
  {
    num: "02",
    title: "Debrief with AI",
    detail:
      "Copy the tutor prompt below so AI quizzes you on root cause, .NET/Azure fix, and the AI twist before formatting your notes.",
  },
  {
    num: "03",
    title: "Scaffold, tick checklist, git push",
    detail:
      "Run new-post, paste your findings, flip done in src/data/curriculum.ts, and push to main to auto-deploy.",
  },
];

export default async function WorkflowPage() {
  const promptPath = path.join(process.cwd(), "AI_TUTOR_PROMPT.md");
  const rawPrompt = await fs.readFile(promptPath, "utf8");
  const match = /```text\r?\n([\s\S]*?)\r?\n```/.exec(rawPrompt);
  const tutorPrompt = match ? match[1].trim() : rawPrompt.trim();

  return (
    <div className="space-y-9">
      <header className="space-y-1.5 border-b border-zinc-800/80 pb-5">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f4f4f5]">
          Workflow
        </h1>
        <p className="text-sm text-[#a1a1aa]">
          Keep the site invisible. Spend 95% of time breaking labs and writing
          short notes.
        </p>
      </header>

      <ol className="divide-y divide-zinc-800/70 border-y border-zinc-800/70">
        {STEPS.map((step) => (
          <li key={step.num} className="py-3.5 flex items-baseline gap-4">
            <span className="font-mono text-xs tabular-nums text-sky-400 shrink-0">
              {step.num}
            </span>
            <div className="space-y-0.5 min-w-0">
              <p className="text-sm sm:text-base font-medium text-[#f4f4f5]">
                {step.title}
              </p>
              <p className="text-sm text-[#a1a1aa] leading-relaxed">
                {step.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <section className="space-y-2">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#a1a1aa]">
          New Note Command
        </h2>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-lg border border-zinc-800 bg-[#111113] px-3 py-2">
          <code
            translate="no"
            className="font-mono text-xs text-zinc-200 overflow-x-auto whitespace-nowrap min-w-0"
          >
            {NEW_POST_CMD}
          </code>
          <CopyButton text={NEW_POST_CMD} />
        </div>
      </section>

      <section className="space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#a1a1aa]">
              AI Study Partner Prompt
            </h2>
            <p className="text-xs text-[#71717a] mt-0.5">
              Source:{" "}
              <code translate="no" className="font-mono text-[#a1a1aa]">
                AI_TUTOR_PROMPT.md
              </code>
            </p>
          </div>
          <CopyButton text={tutorPrompt} label="Copy Prompt" />
        </div>

        <details className="rounded-lg border border-zinc-800 bg-[#111113]">
          <summary className="px-3.5 py-2.5 text-xs font-mono text-[#a1a1aa] hover:text-[#f4f4f5] cursor-pointer select-none transition-colors">
            Show full prompt
          </summary>
          <pre className="border-t border-zinc-800 px-3.5 py-3 overflow-x-auto font-mono text-xs text-zinc-300 leading-relaxed whitespace-pre-wrap">
            {tutorPrompt}
          </pre>
        </details>
      </section>
    </div>
  );
}
