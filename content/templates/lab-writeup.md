---
title: "Lab Note Title (e.g., PortSwigger: User ID Controlled by Request Parameter)"
date: "2026-12-21"
moduleId: "p1-auth-access"
phase: "phase-1"
source: "PortSwigger Web Security Academy"
tags: ["portswigger", "access-control"]
summary: "One crisp sentence on what broke, why it happened, and how to stop it in production."
labUrl: "https://portswigger.net/web-security/access-control"
draft: false
---

## 1. What I Broke (Attack & Mental Model)

Describe the exact vulnerability behavior and request/response change in plain terms.

```http
GET /my-account?id=carlos HTTP/2
Host: example-lab.web-security-academy.net
Cookie: session=wiener-session-token
```

## 2. Root Cause (Code / Architecture Level)

Why did the app let this happen? Name the missing invariant (for example: trusted caller-supplied ID instead of deriving subject identity from the validated token).

## 3. Production Fix (.NET / Azure / Web)

Show the concrete code or architecture pattern that prevents this class of bug.

```csharp
// Example fix snippet
```

## 4. AI / Agentic Twist

How does this exact bug show up in RAG pipelines, MCP servers, or tool-calling agents?

## 5. Key Takeaways

- Bullet 1
- Bullet 2
- Bullet 3
