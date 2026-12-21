---
title: "Breaking Into AI & Security: My 4-Phase Engineering Lab"
date: "2026-12-21"
moduleId: "p1-auth-access"
phase: "phase-1"
source: "Lab Charter"
tags: ["roadmap", "appsec", "azure", "ai-security"]
summary: "Why I am skipping beginner IT security tracks and using a lean public lab to pivot from Senior SWE (.NET/Azure/AI Agents) into AI & Cloud Security."
draft: false
---

## Why This Lab Exists

After 6+ years building distributed systems on **.NET** and **Azure** — plus shipping multi-agent AI tooling, RAG systems, and running a restricted-access AI security model across production products — starting with beginner networking certs would waste time.

This site is my public notebook and curriculum tracker for turning that engineering background into formal **AI Product & Cloud Security** depth.

## The 4-Phase Track

| Phase | Focus | Primary Standards & Labs |
| :--- | :--- | :--- |
| **Phase 1** | AppSec & Threat Modeling | PortSwigger Web Security Academy, OWASP API Top 10, STRIDE |
| **Phase 2** | Cloud, Identity & CI/CD Security | Azure Managed Identities, RBAC, Semgrep, Trivy, Prowler |
| **Phase 3** | AI & Agentic Security | OWASP LLM Top 10, MCP security, MITRE ATLAS, Gandalf, Crucible, NIST AI RMF |
| **Phase 4** | AI-for-Security & Proof of Work | Deterministic SAST + LLM triage benchmarks, MCP Permission Gateway |

## Anti-Fluff Publishing Rule

I am **not** publishing AI-generated textbook summaries like *"What is SQL Injection?"*. Every lab post follows one engineering format:

1. **What I Broke** — The exact request, payload, or misconfiguration and why the app allowed it.
2. **Root Cause** — The missing invariant or broken trust boundary at the code level.
3. **Production Fix** — How to stop it in real **.NET**, **Azure**, or **TypeScript** services.
4. **AI / Agentic Twist** — How the same flaw shows up inside **RAG**, **MCP servers**, or tool-calling agents.
5. **Key Takeaways** — Short bullets I can actually reuse in architecture reviews.

## Next Up

Starting straight in **Phase 1 (`p1-auth-access`)** with PortSwigger Access Control and Authentication labs, then moving down SQLi, SSRF, XSS/CORS, and STRIDE threat modeling.
