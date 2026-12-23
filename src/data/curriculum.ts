export type ModuleStatus = "todo" | "in_progress" | "done";

export interface Phase {
  id: string;
  order: number;
  label: string;
  title: string;
  duration: string;
}

export interface LabItem {
  title: string;
  url: string;
  done: boolean;
}

export interface CurriculumModule {
  id: string;
  phaseId: string;
  code: string;
  title: string;
  status: ModuleStatus;
  labs: LabItem[];
}

export const PHASES: Phase[] = [
  {
    id: "phase-1",
    order: 1,
    label: "Phase 1",
    title: "AppSec & Threat Modeling",
    duration: "3–4 weeks",
  },
  {
    id: "phase-2",
    order: 2,
    label: "Phase 2",
    title: "Cloud, Identity & CI/CD Security",
    duration: "3–4 weeks",
  },
  {
    id: "phase-3",
    order: 3,
    label: "Phase 3",
    title: "AI & Agentic Security",
    duration: "4–6 weeks",
  },
  {
    id: "phase-4",
    order: 4,
    label: "Phase 4",
    title: "AI-for-Security & Proof of Work",
    duration: "4–6 weeks",
  },
];

export const MODULES: CurriculumModule[] = [
  // Phase 1: AppSec & Threat Modeling
  {
    id: "p1-auth-access",
    phaseId: "phase-1",
    code: "P1.1",
    title: "Authentication & Access Control",
    status: "in_progress",
    labs: [
      {
        title: "Unprotected admin functionality",
        url: "https://portswigger.net/web-security/access-control/lab-unprotected-admin-functionality",
        done: false,
      },
      {
        title: "User ID controlled by request parameter (IDOR)",
        url: "https://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter",
        done: false,
      },
      {
        title: "User role can be modified in user profile",
        url: "https://portswigger.net/web-security/access-control/lab-user-role-can-be-modified-in-user-profile",
        done: false,
      },
      {
        title: "JWT authentication bypass via flawed signature verification",
        url: "https://portswigger.net/web-security/jwt/lab-jwt-authentication-bypass-via-flawed-signature-verification",
        done: false,
      },
    ],
  },
  {
    id: "p1-sqli-injection",
    phaseId: "phase-1",
    code: "P1.2",
    title: "SQL & OS Command Injection",
    status: "todo",
    labs: [
      {
        title: "SQL injection WHERE clause (retrieve hidden data)",
        url: "https://portswigger.net/web-security/sql-injection/lab-retrieve-hidden-data",
        done: false,
      },
      {
        title: "SQL injection UNION attack (retrieve data from other tables)",
        url: "https://portswigger.net/web-security/sql-injection/union-attacks/lab-retrieve-data-from-other-tables",
        done: false,
      },
      {
        title: "Blind SQL injection with conditional responses",
        url: "https://portswigger.net/web-security/sql-injection/blind/lab-conditional-responses",
        done: false,
      },
      {
        title: "OS command injection, simple case",
        url: "https://portswigger.net/web-security/os-command-injection/lab-simple",
        done: false,
      },
    ],
  },
  {
    id: "p1-ssrf",
    phaseId: "phase-1",
    code: "P1.3",
    title: "Server-Side Request Forgery",
    status: "todo",
    labs: [
      {
        title: "Basic SSRF against the local server",
        url: "https://portswigger.net/web-security/ssrf/lab-basic-ssrf-against-localhost",
        done: false,
      },
      {
        title: "Basic SSRF against another back-end system",
        url: "https://portswigger.net/web-security/ssrf/lab-basic-ssrf-against-backend-system",
        done: false,
      },
      {
        title: "SSRF with blacklist-based input filter",
        url: "https://portswigger.net/web-security/ssrf/lab-ssrf-with-blacklist-filter",
        done: false,
      },
      {
        title: "Azure IMDS & cloud metadata protection",
        url: "https://learn.microsoft.com/en-us/azure/virtual-machines/instance-metadata-service",
        done: false,
      },
    ],
  },
  {
    id: "p1-xss-csrf",
    phaseId: "phase-1",
    code: "P1.4",
    title: "XSS, CSRF & CORS",
    status: "todo",
    labs: [
      {
        title: "Reflected XSS into HTML context (nothing encoded)",
        url: "https://portswigger.net/web-security/cross-site-scripting/reflected/lab-html-context-nothing-encoded",
        done: false,
      },
      {
        title: "Stored XSS into HTML context (nothing encoded)",
        url: "https://portswigger.net/web-security/cross-site-scripting/stored/lab-html-context-nothing-encoded",
        done: false,
      },
      {
        title: "CSRF vulnerability with no defenses",
        url: "https://portswigger.net/web-security/csrf/lab-no-defenses",
        done: false,
      },
      {
        title: "CORS vulnerability with basic origin reflection",
        url: "https://portswigger.net/web-security/cors/lab-basic-origin-reflection-attack",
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
    labs: [
      {
        title: "OWASP Threat Modeling Cheat Sheet",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html",
        done: false,
      },
      {
        title: "OWASP API Security Top 10 (2023)",
        url: "https://owasp.org/API-Security/editions/2023/en/0x11-t10/",
        done: false,
      },
      {
        title: "Microsoft Threat Modeling Tool",
        url: "https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool",
        done: false,
      },
    ],
  },

  // Phase 2: Cloud, Identity & CI/CD Security
  {
    id: "p2-azure-iam",
    phaseId: "phase-2",
    code: "P2.1",
    title: "Azure IAM & Managed Identities",
    status: "todo",
    labs: [
      {
        title: "Managed Identities for Azure Resources",
        url: "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview",
        done: false,
      },
      {
        title: "Azure RBAC Best Practices",
        url: "https://learn.microsoft.com/en-us/azure/role-based-access-control/best-practices",
        done: false,
      },
      {
        title: "Azure Well-Architected Security Pillar",
        url: "https://learn.microsoft.com/en-us/azure/well-architected/security/",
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
    labs: [
      {
        title: "Semgrep Docs & Custom Rules",
        url: "https://semgrep.dev/docs/",
        done: false,
      },
      {
        title: "Trivy Vulnerability & Container Scanner",
        url: "https://trivy.dev/",
        done: false,
      },
      {
        title: "OWASP CI/CD Security Top 10",
        url: "https://owasp.org/www-project-top-10-ci-cd-security-risks/",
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
    labs: [
      {
        title: "OWASP Docker Security Cheat Sheet",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html",
        done: false,
      },
      {
        title: "Prowler Cloud Security Posture",
        url: "https://github.com/prowler-cloud/prowler",
        done: false,
      },
      {
        title: "Azure Private Link & Private Endpoints",
        url: "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview",
        done: false,
      },
    ],
  },

  // Phase 3: AI & Agentic Security
  {
    id: "p3-owasp-llm",
    phaseId: "phase-3",
    code: "P3.1",
    title: "OWASP LLM Top 10 & Prompt Injection",
    status: "todo",
    labs: [
      {
        title: "Lab: Exploiting LLM APIs with excessive agency",
        url: "https://portswigger.net/web-security/llm-attacks/lab-exploiting-llm-apis-with-excessive-agency",
        done: false,
      },
      {
        title: "Lab: Indirect prompt injection",
        url: "https://portswigger.net/web-security/llm-attacks/lab-indirect-prompt-injection",
        done: false,
      },
      {
        title: "Lab: Insecure output handling in LLMs",
        url: "https://portswigger.net/web-security/llm-attacks/lab-exploiting-insecure-output-handling-in-llms",
        done: false,
      },
      {
        title: "OWASP Top 10 for LLM Applications",
        url: "https://genai.owasp.org/llm-top-10/",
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
    labs: [
      {
        title: "MCP Security Best Practices",
        url: "https://modelcontextprotocol.io/specification/draft/basic/security_best_practices",
        done: false,
      },
      {
        title: "OWASP GenAI Security Project",
        url: "https://genai.owasp.org/",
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
    labs: [
      {
        title: "Lakera Gandalf (Prompt Injection Levels 1–7)",
        url: "https://gandalf.lakera.ai/",
        done: false,
      },
      {
        title: "Dreadnode Crucible (AI Security Challenges)",
        url: "https://crucible.dreadnode.io/",
        done: false,
      },
      {
        title: "MITRE ATLAS Threat Matrix",
        url: "https://atlas.mitre.org/",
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
    labs: [
      {
        title: "Promptfoo Red-Teaming & Security Evals",
        url: "https://www.promptfoo.dev/docs/red-team/",
        done: false,
      },
      {
        title: "NIST AI Risk Management Framework (AI RMF)",
        url: "https://www.nist.gov/itl/ai-risk-management-framework",
        done: false,
      },
    ],
  },

  // Phase 4: AI-for-Security & Proof of Work
  {
    id: "p4-sast-llm-triage",
    phaseId: "phase-4",
    code: "P4.1",
    title: "SAST + LLM Vulnerability Triage",
    status: "todo",
    labs: [
      {
        title: "Semgrep Rules Registry",
        url: "https://semgrep.dev/explore",
        done: false,
      },
      {
        title: "GitHub CodeQL Docs",
        url: "https://codeql.github.com/docs/",
        done: false,
      },
    ],
  },
  {
    id: "p4-mcp-guardrail",
    phaseId: "phase-4",
    code: "P4.2",
    title: "Portfolio: MCP Permission Gateway",
    status: "todo",
    labs: [
      {
        title: "Model Context Protocol Docs",
        url: "https://modelcontextprotocol.io/",
        done: false,
      },
      {
        title: "OWASP Top 10 for LLM Applications",
        url: "https://genai.owasp.org/llm-top-10/",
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

export function getNextLab(): { module: CurriculumModule; lab: LabItem } | null {
  const { activeModule } = getCurriculumStats();
  const activeNext = activeModule.labs.find((lab) => !lab.done);
  if (activeNext) {
    return { module: activeModule, lab: activeNext };
  }

  for (const mod of MODULES) {
    const next = mod.labs.find((lab) => !lab.done);
    if (next) {
      return { module: mod, lab: next };
    }
  }

  return null;
}
