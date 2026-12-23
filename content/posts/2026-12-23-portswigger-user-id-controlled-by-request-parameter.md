---
title: "PortSwigger: User ID Controlled by Request Parameter (IDOR)"
date: "2026-12-23"
moduleId: "p1-auth-access"
phase: "phase-1"
source: "PortSwigger Web Security Academy"
tags: ["portswigger", "access-control", "idor", "dotnet", "mcp"]
summary: "Never trust a user ID in the URL—always read who the caller is from the server-side session or token."
labUrl: "https://portswigger.net/web-security/access-control/lab-user-id-controlled-by-request-parameter"
draft: false
---

## 1. What I Broke

1. Logged in as `wiener` and opened my account page—the URL showed `/my-account?id=wiener`.
2. Changed `id=wiener` to `id=carlos` in the URL.
3. The server loaded Carlos's account page and showed his API key, which solved the lab.

```http
GET /my-account?id=wiener HTTP/2
-> 200 OK (wiener's account)

GET /my-account?id=carlos HTTP/2
-> 200 OK (carlos's account + API key)
```

## 2. Why It Broke (Root Cause)

- **Horizontal privilege escalation (IDOR):** An Insecure Direct Object Reference lets you access another user's data at the same permission level.
- **Trusted user input over session identity:** The server verified that I was logged in, but trusted `id` from the query string instead of checking whether my session actually belonged to `carlos`.

## 3. Production Fix (.NET / Azure / Web)

For "my account" endpoints, drop the `id` parameter completely and read the user from `ClaimsPrincipal`:

```csharp
app.MapGet("/my-account", async (ClaimsPrincipal user, AppDbContext db, CancellationToken ct) =>
{
    var userId = user.FindFirstValue(ClaimTypes.NameIdentifier);
    if (string.IsNullOrEmpty(userId))
        return Results.Unauthorized();

    var account = await db.Accounts
        .AsNoTracking()
        .FirstOrDefaultAsync(a => a.UserId == userId, ct);

    return account is null ? Results.NotFound() : Results.Ok(account);
}).RequireAuthorization();
```

When an endpoint *must* accept a resource ID (like `/orders/{id}`), always scope the query with `&& x.OwnerId == currentUserId` and return `403` or `404` otherwise.

## 4. AI & Agentic Twist

- **URL parameter today, tool argument tomorrow:** Exposing `user_id` or `tenant_id` in an MCP tool schema lets prompt injection swap `id=wiener` to `id=carlos` the exact same way.
- **Keep identity out of LLM arguments:** Read the authenticated user/tenant from the server session inside the MCP tool handler, never from what the model sends.

## 5. Key Takeaways

- Being logged in (**authentication**) never means you can read another user's records (**authorization**).
- Never accept `userId` from query params or request bodies for "my" endpoints—read it from server-validated claims.
- Keep `user_id` and `tenant_id` out of LLM tool schemas so prompt injection cannot pivot across users.
