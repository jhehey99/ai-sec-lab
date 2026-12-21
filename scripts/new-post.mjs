#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const KNOWN_MODULES = new Map([
  ["p1-auth-access", "phase-1"],
  ["p1-sqli-injection", "phase-1"],
  ["p1-ssrf", "phase-1"],
  ["p1-xss-csrf", "phase-1"],
  ["p1-threat-modeling", "phase-1"],
  ["p2-azure-iam", "phase-2"],
  ["p2-cicd-supply-chain", "phase-2"],
  ["p2-container-network", "phase-2"],
  ["p3-owasp-llm", "phase-3"],
  ["p3-mcp-agent-sec", "phase-3"],
  ["p3-red-team-labs", "phase-3"],
  ["p3-security-evals", "phase-3"],
  ["p4-sast-llm-triage", "phase-4"],
  ["p4-mcp-guardrail", "phase-4"],
]);

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith("--")) continue;
    const key = token.slice(2);
    if (key === "dry-run" || key === "draft" || key === "help") {
      args[key] = true;
      continue;
    }
    const value = argv[i + 1];
    if (!value || value.startsWith("--")) {
      throw new Error(`Missing value for --${key}`);
    }
    args[key] = value;
    i += 1;
  }
  return args;
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
}

function inferPhase(moduleId) {
  if (KNOWN_MODULES.has(moduleId)) return KNOWN_MODULES.get(moduleId);
  const match = /^p(\d+)-/.exec(moduleId);
  if (match) return `phase-${match[1]}`;
  return "phase-1";
}

function escapeYaml(value) {
  return JSON.stringify(String(value));
}

function printUsage() {
  console.log(`Usage:
  npm run new-post -- --module p1-auth-access --title "PortSwigger: IDOR Lab" [options]

Options:
  --module   Curriculum module ID (required, e.g., p1-auth-access)
  --title    Post title (required)
  --source   Source name (default: "PortSwigger Web Security Academy")
  --tags     Comma-separated tags (default: "portswigger,lab-note")
  --lab-url  Optional lab reference URL
  --draft    Mark frontmatter draft: true
  --dry-run  Print generated file path & contents without writing`);
}

function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.help || !args.module || !args.title) {
    printUsage();
    process.exit(args.help ? 0 : 1);
  }

  const moduleId = String(args.module).trim();
  const title = String(args.title).trim();
  const phase = inferPhase(moduleId);

  if (!KNOWN_MODULES.has(moduleId)) {
    console.warn(
      `Warning: "${moduleId}" is not in the default curriculum map. Using inferred phase "${phase}".`,
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  const slug = slugify(title);
  if (!slug) {
    throw new Error("Title must contain at least one letter or number.");
  }

  const source = args.source
    ? String(args.source).trim()
    : "PortSwigger Web Security Academy";
  const tags = (args.tags ? String(args.tags) : "portswigger,lab-note")
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
  const labUrl = args["lab-url"] ? String(args["lab-url"]).trim() : "";
  const draft = Boolean(args.draft);

  const filename = `${today}-${slug}.md`;
  const targetDir = path.join(process.cwd(), "content", "posts");
  const targetPath = path.join(targetDir, filename);

  const frontmatterLines = [
    "---",
    `title: ${escapeYaml(title)}`,
    `date: ${escapeYaml(today)}`,
    `moduleId: ${escapeYaml(moduleId)}`,
    `phase: ${escapeYaml(phase)}`,
    `source: ${escapeYaml(source)}`,
    `tags: [${tags.map((t) => escapeYaml(t)).join(", ")}]`,
    `summary: ${escapeYaml("One crisp sentence on what broke, why it happened, and how to stop it.")}`,
    ...(labUrl ? [`labUrl: ${escapeYaml(labUrl)}`] : []),
    `draft: ${draft}`,
    "---",
  ];

  const body = `
## 1. What I Broke (Attack & Mental Model)

Describe the exact request, payload, or misconfiguration and what changed in the response.

\`\`\`http
GET /replace-me HTTP/2
Host: example-lab.local
\`\`\`

## 2. Root Cause (Code / Architecture Level)

Name the exact trust boundary or invariant that failed.

## 3. Production Fix (.NET / Azure / Web)

Show the concrete code, IAM policy, or header change that eliminates the root cause.

\`\`\`csharp
// Replace with production fix
\`\`\`

## 4. AI / Agentic Twist

How does this same vulnerability show up in RAG pipelines, MCP servers, or tool-calling agents?

## 5. Key Takeaways

- Takeaway 1
- Takeaway 2
`;

  const output = `${frontmatterLines.join("\n")}\n${body}`;

  if (args["dry-run"]) {
    console.log(`[dry-run] Would write: ${targetPath}\n`);
    console.log(output);
    return;
  }

  fs.mkdirSync(targetDir, { recursive: true });
  if (fs.existsSync(targetPath)) {
    throw new Error(`Refusing to overwrite existing file: ${targetPath}`);
  }

  fs.writeFileSync(targetPath, output, "utf8");
  console.log(`Created writeup: ${targetPath}`);
  console.log(`Next: edit the file, preview with npm run dev, then git push to publish.`);
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
