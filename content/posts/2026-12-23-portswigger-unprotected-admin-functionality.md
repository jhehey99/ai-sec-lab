---
title: "PortSwigger: Unprotected Admin Functionality"
date: "2026-12-23"
moduleId: "p1-auth-access"
phase: "phase-1"
source: "PortSwigger Web Security Academy"
tags: ["portswigger", "access-control", "dotnet", "mcp"]
summary: "Hiding an admin route in robots.txt is not security—every sensitive endpoint and AI tool needs a server-side role check."
labUrl: "https://portswigger.net/web-security/access-control/lab-unprotected-admin-functionality"
draft: false
---

## 1. What I Broke

1. Opened `/robots.txt` on the lab site and saw a disallowed admin path (`/administrator-panel`).
2. Opened that URL directly in the browser without logging in.
3. The admin panel loaded with zero permission checks—clicked **Delete** on `carlos` and solved the lab.

```http
GET /robots.txt HTTP/2
-> Disallow: /administrator-panel

GET /administrator-panel HTTP/2
-> 200 OK (admin page exposed, no login or role check)
```

## 2. Why It Broke (Root Cause)

- **Security by obscurity fails:** Hiding a route from the menu—or telling search engines to skip it in `robots.txt`—does not protect it. `robots.txt` is public, so listing sensitive routes there hands attackers a map.
- **Missing server-side authorization:** The server handled the admin route without checking if the caller was logged in (**authentication**) or had an admin role (**authorization**).

## 3. Production Fix (.NET / Azure / Web)

Enforce role checks on the server and deny access by default:

```csharp
// Deny by default for all endpoints unless explicitly marked [AllowAnonymous]
builder.Services.AddAuthorization(options =>
{
    options.FallbackPolicy = new AuthorizationPolicyBuilder()
        .RequireAuthenticatedUser()
        .Build();

    options.AddPolicy("AdminOnly", policy => policy.RequireRole("Admin"));
});

// Protect every admin route on the server
app.MapPost("/admin/users/{id}/delete", DeleteUser)
   .RequireAuthorization("AdminOnly");
```

- Never put admin or internal paths in `robots.txt`.
- Protect the API route on the server, not just by hiding buttons in the UI.

## 4. AI & Agentic Twist

- **Prompts are not access control:** Telling an LLM in a system prompt *"only call `delete_user` for admins"* is the AI version of hiding a URL in `robots.txt`. Prompt injection can bypass it easily.
- **Enforce roles inside the MCP tool server:** Check the signed-in user's real role/claims in server code before running any destructive tool.

## 5. Key Takeaways

- Always check `/robots.txt`, HTML source, and JS bundles first during recon—hidden paths leak often.
- A hidden URL is never a security boundary; every sensitive route must enforce auth + role checks on the server.
- Apply the same deny-by-default rule to MCP tools and AI agent actions.
