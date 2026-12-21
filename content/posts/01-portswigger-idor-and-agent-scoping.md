---
title: "Starter Lab Note: Broken Access Control (IDOR) — From PortSwigger to .NET APIs & MCP Tools"
date: "2026-12-21"
moduleId: "p1-auth-access"
phase: "phase-1"
source: "PortSwigger Web Security Academy"
tags: ["portswigger", "access-control", "idor", "dotnet", "mcp"]
summary: "How trusting a caller-supplied object ID breaks both traditional REST APIs and tool-calling AI agents — and how to enforce ownership cleanly in .NET and MCP."
labUrl: "https://portswigger.net/web-security/access-control"
draft: false
---

> **Note:** This is a worked starter template showing the exact **Break → Root Cause → Production Fix → AI/Agentic Twist** format for future lab writeups.

## 1. What I Broke (Attack & Mental Model)

In a classic **Insecure Direct Object Reference (IDOR)** scenario, the server checks that you are logged in (*authentication*), but never verifies whether you own the record referenced by the URL or query parameter (*authorization*).

Swapping the identifier in an authenticated request exposes another user's account data:

```http
GET /api/subscriptions?accountId=carlos-1042 HTTP/2
Host: lab-app.web-security-academy.net
Authorization: Bearer <wiener-valid-jwt>
```

Expected response when `accountId` belongs to another tenant: `403 Forbidden` (or `404 Not Found` to avoid ID enumeration).
Vulnerable response: `200 OK` with Carlos's subscription details.

## 2. Root Cause (Code / Architecture Level)

The API treated a **client-controlled identifier** (`accountId`) as an authorization proof instead of scoping queries against the verified identity claims (`sub` / `tenant_id`) from the server-validated token.

The same anti-pattern appears when:
- Teams rely on non-guessable UUIDs as their only defense ("security through obscurity").
- Authorization checks live only in the frontend UI or API gateway instead of close to the data query.

## 3. Production Fix (.NET / Azure / Web)

Derive the caller's identity and tenant strictly from `ClaimsPrincipal`, then enforce ownership inside the query or via an authorization handler:

```csharp
app.MapGet("/api/subscriptions/{subscriptionId:guid}", async (
    Guid subscriptionId,
    ClaimsPrincipal user,
    AppDbContext db,
    CancellationToken ct) =>
{
    var tenantId = user.FindFirst("tid")?.Value;
    if (string.IsNullOrEmpty(tenantId))
        return Results.Unauthorized();

    var subscription = await db.Subscriptions
        .AsNoTracking()
        .FirstOrDefaultAsync(
            s => s.Id == subscriptionId && s.TenantId == tenantId,
            ct);

    return subscription is null
        ? Results.NotFound()
        : Results.Ok(subscription);
}).RequireAuthorization();
```

### Bonus: Safe Rendering Check

Security writeups often include raw attack strings like `<script>alert(1)</script>` or `"><img src=x onerror=alert(1)>`. This Markdown pipeline keeps HTML disabled (`allowDangerousHtml` stays off) so untrusted payloads render as harmless escaped text rather than executable markup:

```html
<!-- Stored as text, never executed -->
<script>alert(1)</script>
```

## 4. AI / Agentic Twist

**This is the exact same bug class inside MCP servers and tool-calling agents — often called Confused Deputy / Excessive Agency.**

Suppose you expose an MCP tool to an AI assistant:

```json
{
  "tool": "get_plant_alerts",
  "arguments": { "tenant_id": "plant-b-prod" }
}
```

If the MCP tool trusts `tenant_id` chosen by the LLM:
- The LLM holds a broad service-principal token for *all* tenants.
- An indirect prompt injection inside a knowledge base article can instruct the agent to call `get_plant_alerts(tenant_id="plant-b-prod")` and summarize another customer's data.

**Production defense for AI agents:**
1. **Never pass tenant/user identity as an LLM-editable tool argument** — bind it from the authenticated session context inside the tool server.
2. **Scope credentials per user**, not to a shared god-mode service principal.
3. **Add automated evals** attempting cross-tenant tool calls on every PR.

## 5. Key Takeaways

- Authentication (`who are you?`) is never authorization (`what may you touch?`).
- Bind object queries to server-validated claims (`tid` / `sub`), not client or LLM parameters.
- Treat LLM tool arguments as **untrusted user input** — apply the same OWASP API1 checks to MCP tools that you apply to public REST endpoints.
