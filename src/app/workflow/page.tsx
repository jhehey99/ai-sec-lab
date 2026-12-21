import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { CopyButton } from "@/components/copy-button";

export const metadata: Metadata = {
  title: "Workflow",
  description:
    "The 3-step lab loop: break a lab, debrief with the AI tutor prompt, scaffold a Markdown writeup, and push to Vercel.",
};

const NEW_POST_CMD =
  'npm run new-post -- --module p1-auth-access --title "PortSwigger: User ID Controlled by Request Parameter"';

export default async function WorkflowPage() {
  const promptPath = path.join(process.cwd(), "AI_TUTOR_PROMPT.md");
  const rawPrompt = await fs.readFile(promptPath, "utf8");
  const match = /```text\r?\n([\s\S]*?)\r?\n```/.exec(rawPrompt);
  const tutorPrompt = match ? match[1].trim() : rawPrompt.trim();

  return (
    <div className="space-y-10">
      <header className="space-y-2 border-b border-[#27272a] pb-6">
        <p className="font-mono text-xs uppercase tracking-wider text-sky-400">
          Operating Loop
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#f4f4f5]">
          Learning &amp; Publishing Workflow
        </h1>
        <p className="text-sm sm:text-base text-[#a1a1aa] max-w-2xl leading-relaxed">
          Keep the platform invisible so 95% of your time goes into solving labs
          and mapping findings back to real .NET, Azure, and AI agent systems.
        </p>
      </header>

      <section className="grid md:grid-cols-3 gap-3">
        <div className="rounded-xl border border-[#27272a] bg-[#111113] p-5 space-y-2">
          <p className="font-mono text-xs text-sky-400">STEP 01</p>
          <h2 className="text-base font-semibold text-[#f4f4f5]">
            Break a Lab First
          </h2>
          <p className="text-sm text-[#a1a1aa] leading-relaxed">
            Solve (or genuinely get stuck on) a PortSwigger, Azure, or AI
            attack lab. Save raw HTTP requests, payloads, and notes before asking
            AI anything.
          </p>
        </div>

        <div className="rounded-xl border border-[#27272a] bg-[#111113] p-5 space-y-2">
          <p className="font-mono text-xs text-sky-400">STEP 02</p>
          <h2 className="text-base font-semibold text-[#f4f4f5]">
            Debrief With AI Tutor
          </h2>
          <p className="text-sm text-[#a1a1aa] leading-relaxed">
            Paste the prompt below so AI grills you on the root cause, .NET /
            Azure defense, and AI/agentic twist before formatting your own
            notes.
          </p>
        </div>

        <div className="rounded-xl border border-[#27272a] bg-[#111113] p-5 space-y-2">
          <p className="font-mono text-xs text-sky-400">STEP 03</p>
          <h2 className="text-base font-semibold text-[#f4f4f5]">
            Scaffold &amp; git push
          </h2>
          <p className="text-sm text-[#a1a1aa] leading-relaxed">
            Generate a Markdown file with{" "}
            <code className="font-mono text-xs text-[#e4e4e7]">
              npm run new-post
            </code>
            , paste your findings, tick your lab in{" "}
            <code className="font-mono text-xs text-[#e4e4e7]">
              src/data/curriculum.ts
            </code>
            , and push to deploy on Vercel.
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-[#27272a] bg-[#111113] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#f4f4f5]">
              Scaffold Command
            </h2>
            <p className="text-xs text-[#a1a1aa]">
              Creates a pre-filled file inside{" "}
              <code className="font-mono">content/posts/</code> with valid
              frontmatter and section headings.
            </p>
          </div>
          <CopyButton text={NEW_POST_CMD} />
        </div>
        <pre className="rounded-lg border border-[#27272a] bg-[#09090b] p-3.5 overflow-x-auto font-mono text-xs text-sky-300">
          {NEW_POST_CMD}
        </pre>
      </section>

      <section className="rounded-xl border border-[#27272a] bg-[#111113] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[#f4f4f5]">
              AI Study Partner Prompt
            </h2>
            <p className="text-xs text-[#a1a1aa]">
              Loaded directly from{" "}
              <code className="font-mono">AI_TUTOR_PROMPT.md</code>. Edit the
              file to customize it.
            </p>
          </div>
          <CopyButton text={tutorPrompt} label="Copy Prompt" />
        </div>
        <pre className="rounded-lg border border-[#27272a] bg-[#09090b] p-4 overflow-x-auto font-mono text-xs text-[#d4d4d8] leading-relaxed whitespace-pre-wrap">
          {tutorPrompt}
        </pre>
      </section>

      <section className="rounded-xl border border-[#27272a] bg-[#111113] p-5 space-y-2">
        <h2 className="text-base font-semibold text-[#f4f4f5]">
          Updating Progress
        </h2>
        <p className="text-sm text-[#a1a1aa] leading-relaxed">
          Open{" "}
          <code className="font-mono text-xs text-[#e4e4e7]">
            src/data/curriculum.ts
          </code>
          , flip <code className="font-mono text-xs text-[#e4e4e7]">done</code>{" "}
          from <code className="font-mono text-xs">false</code> to{" "}
          <code className="font-mono text-xs">true</code> on finished labs, and
          change module{" "}
          <code className="font-mono text-xs text-[#e4e4e7]">status</code>{" "}
          between <code className="font-mono text-xs">todo</code>,{" "}
          <code className="font-mono text-xs">in_progress</code>, and{" "}
          <code className="font-mono text-xs">done</code>.
        </p>
      </section>
    </div>
  );
}
