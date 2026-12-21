export type ModuleStatus = "todo" | "in_progress" | "done";

export interface Phase {
  id: string;
  order: number;
  label: string;
  title: string;
  duration: string;
  summary: string;
}

export interface ModuleResource {
  label: string;
  url: string;
}

export interface LabItem {
  title: string;
  done: boolean;
}

export interface CurriculumModule {
  id: string;
  phaseId: string;
  code: string;
  title: string;
  status: ModuleStatus;
  summary: string;
  deliverable: string;
  resources: ModuleResource[];
  labs: LabItem[];
}

export const PHASES: Phase[] = [
  {
    id: "phase-1",
    order: 1,
    label: "Phase 1",
    title: "AppSec & Threat Modeling (PortSwigger Focus)",
    duration: "3–4 weeks",
    summary:
      "Learn how modern web apps and APIs break, then map each vulnerability class straight to .NET APIs, Azure services, and architecture reviews.",
  },
  {
    id: "phase-2",
    order: 2,
    label: "Phase 2",
    title: "Cloud, Identity & CI/CD Security (Azure)",
    duration: "3–4 weeks",
    summary:
      "Turn existing Azure and DevOps experience into formal CloudSec depth: least-privilege identities, supply-chain checks, and hardened containers.",
  },
  {
    id: "phase-3",
    order: 3,
    label: "Phase 3",
    title: "AI & Agentic Security",
    duration: "4–6 weeks",
    summary:
      "Focus on what breaks in RAG pipelines, MCP servers, and tool-calling agents — indirect prompt injection, excessive agency, and automated evals.",
  },
  {
    id: "phase-4",
    order: 4,
    label: "Phase 4",
    title: "AI-for-Security & Proof of Work",
    duration: "4–6 weeks",
    summary:
      "Combine deterministic scanners with multi-agent LLM triage and ship public portfolio artifacts hiring managers can inspect directly.",
  },
];

export const MODULES: CurriculumModule[] = [
  // Phase 1: AppSec & Threat Modeling
  {
    id: "p1-auth-access",
    phaseId: "phase-1",
    code: "P1.1",
    title: "Authentication & Access Control (IDOR, Privilege Escalation, OAuth/JWT)",
    status: "in_progress",
    summary:
      "Master horizontal and vertical privilege escalation, insecure direct object references (IDOR), session flaws, and OAuth/JWT misconfigurations.",
    deliverable:
      "Publish 2+ Break → Root Cause → .NET/MCP Fix writeups from PortSwigger Access Control & Auth labs.",
    resources: [
      {
        label: "PortSwigger: Access Control Vulnerabilities",
        url: "https://portswigger.net/web-security/access-control",
      },
      {
        label: "PortSwigger: Authentication Labs",
        url: "https://portswigger.net/web-security/authentication",
      },
      {
        label: "PortSwigger: JWT Attacks",
        url: "https://portswigger.net/web-security/jwt",
      },
      {
        label: "OWASP API Security Top 10 (API1 & API2)",
        url: "https://owasp.org/API-Security/editions/2023/en/0x11-t10/",
      },
    ],
    labs: [
      {
        title: "Unprotected admin functionality & unpredictable URL",
        done: false,
      },
      {
        title: "User ID controlled by request parameter (IDOR)",
        done: false,
      },
      {
        title: "User role modified in user profile / mass assignment",
        done: false,
      },
      {
        title: "JWT authentication bypass via flawed signature verification",
        done: false,
      },
      {
        title: "Writeup: Map one IDOR lab to .NET authorization & MCP tool scoping",
        done: true,
      },
    ],
  },
  {
    id: "p1-sqli-injection",
    phaseId: "phase-1",
    code: "P1.2",
    title: "SQL Injection & Server-Side Injection",
    status: "todo",
    summary:
      "Exploit classic, UNION, and blind SQL injection plus OS command injection, then verify how parameterized EF Core/Dapper queries and strict input validation stop them.",
    deliverable:
      "Publish 1 SQLi deep-dive comparing vulnerable string interpolation vs. parameterized .NET queries and safe read-only AI DB tools.",
    resources: [
      {
        label: "PortSwigger: SQL Injection",
        url: "https://portswigger.net/web-security/sql-injection",
      },
      {
        label: "PortSwigger: OS Command Injection",
        url: "https://portswigger.net/web-security/os-command-injection",
      },
      {
        label: "OWASP SQL Injection Prevention Cheat Sheet",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
      },
    ],
    labs: [
      {
        title: "SQL injection WHERE clause allowing retrieval of hidden data",
        done: false,
      },
      {
        title: "SQL injection UNION attack retrieving data from other tables",
        done: false,
      },
      {
        title: "Blind SQL injection with conditional responses",
        done: false,
      },
      {
        title: "OS command injection, simple case & blind output redirection",
        done: false,
      },
    ],
  },
  {
    id: "p1-ssrf",
    phaseId: "phase-1",
    code: "P1.3",
    title: "Server-Side Request Forgery (SSRF)",
    status: "todo",
    summary:
      "Trick servers into calling internal services and cloud metadata endpoints, and understand why AI agents with fetch/browse tools amplify SSRF risk.",
    deliverable:
      "Write a short field guide covering Azure IMDS protections, outbound allowlists, and safe URL-fetching wrappers for AI tools.",
    resources: [
      {
        label: "PortSwigger: Server-Side Request Forgery (SSRF)",
        url: "https://portswigger.net/web-security/ssrf",
      },
      {
        label: "OWASP Server-Side Request Forgery Prevention",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html",
      },
      {
        label: "Azure Instance Metadata Service (IMDS) Overview",
        url: "https://learn.microsoft.com/en-us/azure/virtual-machines/instance-metadata-service",
      },
    ],
    labs: [
      {
        title: "Basic SSRF against the local server",
        done: false,
      },
      {
        title: "Basic SSRF against another back-end system",
        done: false,
      },
      {
        title: "SSRF with blacklist-based input filter bypass",
        done: false,
      },
      {
        title: "Design checklist: SSRF-safe URL fetcher for MCP/agent tools",
        done: false,
      },
    ],
  },
  {
    id: "p1-xss-csrf",
    phaseId: "phase-1",
    code: "P1.4",
    title: "XSS, CSRF, CORS & Browser Security",
    status: "todo",
    summary:
      "Break client-side trust boundaries via reflected/stored/DOM XSS, CSRF, and permissive CORS. Practice enforcing CSP headers and safe Markdown rendering for AI chat UIs.",
    deliverable:
      "Switch this lab site's CSP from Report-Only to enforced mode after auditing violations, and document one XSS-in-LLM-output writeup.",
    resources: [
      {
        label: "PortSwigger: Cross-Site Scripting (XSS)",
        url: "https://portswigger.net/web-security/cross-site-scripting",
      },
      {
        label: "PortSwigger: Cross-Site Request Forgery (CSRF)",
        url: "https://portswigger.net/web-security/csrf",
      },
      {
        label: "PortSwigger: CORS Vulnerabilities",
        url: "https://portswigger.net/web-security/cors",
      },
    ],
    labs: [
      {
        title: "Reflected XSS into HTML context with nothing encoded",
        done: false,
      },
      {
        title: "Stored XSS into HTML context & DOM XSS sink analysis",
        done: false,
      },
      {
        title: "CSRF vulnerability with no defenses",
        done: false,
      },
      {
        title: "CORS vulnerability with basic origin reflection",
        done: false,
      },
    ],
  },
  {
    id: "p1-threat-modeling",
    phaseId: "phase-1",
    code: "P1.5",
    title: "STRIDE Threat Modeling & OWASP API Top 10",
    status: "todo",
    summary:
      "Run structured threat modeling during architecture reviews: trust boundaries, data flows, abuse cases, and prioritized mitigations.",
    deliverable:
      "Publish a sanitized STRIDE threat model of a distributed Azure microservice + event bus + RAG assistant architecture.",
    resources: [
      {
        label: "OWASP Threat Modeling Cheat Sheet",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html",
      },
      {
        label: "OWASP API Security Top 10 (2023)",
        url: "https://owasp.org/API-Security/editions/2023/en/0x11-t10/",
      },
      {
        label: "Microsoft Threat Modeling Tool Docs",
        url: "https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool",
      },
    ],
    labs: [
      {
        title: "Diagram data flows & trust boundaries for a sample microservice system",
        done: false,
      },
      {
        title: "Walk every component through STRIDE and rank top 5 risks",
        done: false,
      },
      {
        title: "Add 3 reusable threat-model questions for team architecture reviews",
        done: false,
      },
    ],
  },

  // Phase 2: Cloud, Identity & CI/CD Security (Azure)
  {
    id: "p2-azure-iam",
    phaseId: "phase-2",
    code: "P2.1",
    title: "Azure IAM, Managed Identities & Zero-Trust Auth",
    status: "todo",
    summary:
      "Eliminate shared keys and long-lived secrets with managed identities, service principals, workload identity federation, and scoped RBAC.",
    deliverable:
      "Write a migration playbook showing shared access keys → Entra ID managed identity / RBAC with verification checks.",
    resources: [
      {
        label: "Microsoft Learn: Managed Identities for Azure Resources",
        url: "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview",
      },
      {
        label: "Azure Well-Architected Security Pillar",
        url: "https://learn.microsoft.com/en-us/azure/well-architected/security/",
      },
      {
        label: "Azure RBAC Best Practices",
        url: "https://learn.microsoft.com/en-us/azure/role-based-access-control/best-practices",
      },
    ],
    labs: [
      {
        title: "Audit a sample Azure Service Bus / Storage setup for overly broad roles",
        done: false,
      },
      {
        title: "Design workload identity federation for CI/CD (zero client secrets)",
        done: false,
      },
      {
        title: "Document least-privilege RBAC patterns for multi-service apps",
        done: false,
      },
    ],
  },
  {
    id: "p2-cicd-supply-chain",
    phaseId: "phase-2",
    code: "P2.2",
    title: "CI/CD Security, SAST & SCA",
    status: "todo",
    summary:
      "Embed automated static analysis (Semgrep, CodeQL), dependency/image scanning (Trivy), secret detection, and branch/pipeline protections without killing velocity.",
    deliverable:
      "Ship a working CI security workflow scanning this repo or a .NET/TS demo repo with SARIF findings and noise-tuning notes.",
    resources: [
      {
        label: "Semgrep Documentation",
        url: "https://semgrep.dev/docs/",
      },
      {
        label: "Trivy Security Scanner Docs",
        url: "https://trivy.dev/",
      },
      {
        label: "OWASP CI/CD Security Top 10",
        url: "https://owasp.org/www-project-top-10-ci-cd-security-risks/",
      },
    ],
    labs: [
      {
        title: "Run Semgrep locally and write 1 custom rule for a .NET or TS anti-pattern",
        done: false,
      },
      {
        title: "Scan dependencies and a Docker image with Trivy",
        done: false,
      },
      {
        title: "Add secret scanning and lock down CI pipeline permissions",
        done: false,
      },
    ],
  },
  {
    id: "p2-container-network",
    phaseId: "phase-2",
    code: "P2.3",
    title: "Container Hardening & Private Networking",
    status: "todo",
    summary:
      "Harden Docker images (minimal base, non-root user, read-only filesystem) and isolate Azure data services with private endpoints and posture checks.",
    deliverable:
      "Publish a before/after container hardening & cloud posture audit writeup with measured attack-surface reduction.",
    resources: [
      {
        label: "OWASP Docker Security Cheat Sheet",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html",
      },
      {
        label: "Prowler Cloud Security Tool",
        url: "https://github.com/prowler-cloud/prowler",
      },
      {
        label: "Azure Private Link & Private Endpoints",
        url: "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview",
      },
    ],
    labs: [
      {
        title: "Harden a sample Dockerfile (multi-stage, non-root, pinned digest)",
        done: false,
      },
      {
        title: "Run Prowler or Defender posture checks against a sandbox environment",
        done: false,
      },
      {
        title: "Document private endpoint + NSG segmentation for an AI/RAG stack",
        done: false,
      },
    ],
  },

  // Phase 3: AI & Agentic Security
  {
    id: "p3-owasp-llm",
    phaseId: "phase-3",
    code: "P3.1",
    title: "OWASP LLM Top 10 & Indirect Prompt Injection",
    status: "todo",
    summary:
      "Understand how untrusted documents poison RAG context, trigger indirect prompt injection, leak cross-tenant embeddings, or cause unsafe output rendering.",
    deliverable:
      "Build a minimal RAG poisoning demo and publish the defense pattern (tenant ACL filters before retrieval + strict output handling).",
    resources: [
      {
        label: "OWASP Top 10 for LLM Applications",
        url: "https://genai.owasp.org/llm-top-10/",
      },
      {
        label: "OWASP Prompt Injection Prevention Cheat Sheet",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html",
      },
      {
        label: "PortSwigger: Web LLM Attacks",
        url: "https://portswigger.net/web-security/llm-attacks",
      },
    ],
    labs: [
      {
        title: "Complete PortSwigger Web LLM attack labs",
        done: false,
      },
      {
        title: "Reproduce indirect prompt injection via a poisoned RAG document",
        done: false,
      },
      {
        title: "Implement pre-retrieval tenant/ACL filtering in a demo vector search",
        done: false,
      },
    ],
  },
  {
    id: "p3-mcp-agent-sec",
    phaseId: "phase-3",
    code: "P3.2",
    title: "Securing MCP Servers & Tool-Calling Agents",
    status: "todo",
    summary:
      "Apply least privilege to agentic workflows: per-user tool scoping, schema validation, sandboxed execution, MCP poisoning defenses, and human-in-the-loop approvals.",
    deliverable:
      "Write an architectural blueprint for securing MCP servers and multi-agent tools in enterprise production systems.",
    resources: [
      {
        label: "OWASP GenAI Security Project",
        url: "https://genai.owasp.org/",
      },
      {
        label: "Model Context Protocol Security Guidance",
        url: "https://modelcontextprotocol.io/specification/draft/basic/security_best_practices",
      },
    ],
    labs: [
      {
        title: "Threat model an MCP server with read/write tools using STRIDE",
        done: false,
      },
      {
        title: "Design a confused-deputy & excessive-agency mitigation checklist",
        done: false,
      },
      {
        title: "Prototype human-in-the-loop confirmation for destructive tool calls",
        done: false,
      },
    ],
  },
  {
    id: "p3-red-team-labs",
    phaseId: "phase-3",
    code: "P3.3",
    title: "AI Attack Labs & MITRE ATLAS",
    status: "todo",
    summary:
      "Practice adversarial prompting and AI challenge labs, then map real techniques and mitigations cleanly using MITRE ATLAS vocabulary.",
    deliverable:
      "Publish a lab report mapping 5 attack attempts to MITRE ATLAS technique IDs and concrete architectural mitigations.",
    resources: [
      {
        label: "MITRE ATLAS Framework",
        url: "https://atlas.mitre.org/",
      },
      {
        label: "Lakera Gandalf",
        url: "https://gandalf.lakera.ai/",
      },
      {
        label: "Dreadnode Crucible",
        url: "https://crucible.dreadnode.io/",
      },
    ],
    labs: [
      {
        title: "Clear Lakera Gandalf levels 1–7 and log what bypassed each guardrail",
        done: false,
      },
      {
        title: "Complete 2–3 AI/agent challenges on Dreadnode Crucible",
        done: false,
      },
      {
        title: "Map findings to MITRE ATLAS tactics and techniques",
        done: false,
      },
    ],
  },
  {
    id: "p3-security-evals",
    phaseId: "phase-3",
    code: "P3.4",
    title: "AI Security Evals & NIST AI RMF",
    status: "todo",
    summary:
      "Treat AI security regressions like unit tests: automated adversarial suites for data leakage, prompt injection, and tool misuse plus risk language for executives.",
    deliverable:
      "Ship a 20-case automated security eval suite and summarize how findings map to NIST AI RMF (Govern, Map, Measure, Manage).",
    resources: [
      {
        label: "NIST AI Risk Management Framework (AI RMF)",
        url: "https://www.nist.gov/itl/ai-risk-management-framework",
      },
      {
        label: "Promptfoo Red-Teaming & Evals",
        url: "https://www.promptfoo.dev/docs/red-team/",
      },
    ],
    labs: [
      {
        title: "Author 20 adversarial prompt & tool-misuse test cases",
        done: false,
      },
      {
        title: "Run automated pass/fail scoring before and after hardening",
        done: false,
      },
      {
        title: "Write a 1-page NIST AI RMF summary tailored to engineering leadership",
        done: false,
      },
    ],
  },

  // Phase 4: AI-for-Security & Proof of Work
  {
    id: "p4-sast-llm-triage",
    phaseId: "phase-4",
    code: "P4.1",
    title: "Deterministic SAST + LLM Vulnerability Triage",
    status: "todo",
    summary:
      "Combine reliable static scanners (Semgrep/CodeQL) with LLM triage to cut false positives, explain exploitability, and propose minimal verified PR fixes.",
    deliverable:
      "Benchmark deterministic + LLM triage on a labeled sample repo and report precision, recall, and review time saved.",
    resources: [
      {
        label: "Semgrep Rules Registry",
        url: "https://semgrep.dev/explore",
      },
      {
        label: "GitHub CodeQL Docs",
        url: "https://codeql.github.com/docs/",
      },
    ],
    labs: [
      {
        title: "Collect 15–20 real/synthetic SAST alerts (true + false positives)",
        done: false,
      },
      {
        title: "Build a structured triage prompt/pipeline outputting evidence & confidence",
        done: false,
      },
      {
        title: "Measure precision/recall and publish what failed",
        done: false,
      },
    ],
  },
  {
    id: "p4-mcp-guardrail",
    phaseId: "phase-4",
    code: "P4.2",
    title: "Portfolio Build: MCP Permission Gateway & Audit Layer",
    status: "todo",
    summary:
      "Build a small, production-minded open-source proxy/middleware for MCP servers enforcing per-user tool policy, input/output checks, rate limits, and audit logs.",
    deliverable:
      "Public GitHub repo + architecture writeup + demo showing blocked unauthorized tool calls and full audit trace.",
    resources: [
      {
        label: "OWASP Top 10 for LLM Applications",
        url: "https://genai.owasp.org/llm-top-10/",
      },
      {
        label: "Model Context Protocol Docs",
        url: "https://modelcontextprotocol.io/",
      },
    ],
    labs: [
      {
        title: "Define policy schema (allowlist, user scopes, approval-required tools)",
        done: false,
      },
      {
        title: "Implement policy enforcement + structured JSON audit logging",
        done: false,
      },
      {
        title: "Add adversarial regression tests and publish architecture post",
        done: false,
      },
    ],
  },
];

export function getPhaseById(phaseId: string): Phase | undefined {
  return PHASES.find((phase) => phase.id === phaseId);
}

export function getModuleById(moduleId: string): CurriculumModule | undefined {
  return MODULES.find((mod) => mod.id === moduleId);
}

export function getModulesByPhase(phaseId: string): CurriculumModule[] {
  return MODULES.filter((mod) => mod.phaseId === phaseId);
}

export function getCurriculumStats() {
  const totalModules = MODULES.length;
  const doneModules = MODULES.filter((mod) => mod.status === "done").length;
  const inProgressModules = MODULES.filter(
    (mod) => mod.status === "in_progress",
  ).length;
  const totalLabs = MODULES.reduce((sum, mod) => sum + mod.labs.length, 0);
  const doneLabs = MODULES.reduce(
    (sum, mod) => sum + mod.labs.filter((lab) => lab.done).length,
    0,
  );
  const activeModule =
    MODULES.find((mod) => mod.status === "in_progress") ?? MODULES[0];

  return {
    totalModules,
    doneModules,
    inProgressModules,
    totalLabs,
    doneLabs,
    activeModule,
    moduleProgressPct:
      totalModules > 0 ? Math.round((doneModules / totalModules) * 100) : 0,
    labProgressPct: totalLabs > 0 ? Math.round((doneLabs / totalLabs) * 100) : 0,
  };
}
