---
title: "PortSwigger: User Role Modified in Profile (Mass Assignment)"
date: "2026-12-23"
moduleId: "p1-auth-access"
phase: "phase-1"
source: "PortSwigger Web Security Academy"
tags: ["portswigger", "access-control", "mass-assignment", "dotnet", "mcp"]
summary: "Never bind raw request JSON directly to a database model—use strict allowlist DTOs so callers cannot overwrite hidden fields like roleid."
labUrl: "https://portswigger.net/web-security/access-control/lab-user-role-can-be-modified-in-user-profile"
draft: false
---

## 1. What I Broke

1. Submitted the normal email update form and inspected `POST /my-account/change-email` in DevTools Network—the response exposed a `roleid` field.
2. Replayed the request from DevTools Console using `fetch(...)`. Trying `"role": 2` did not match the model property name.
3. Changed it to `"roleid": 2`—the server returned `200 OK`, upgraded the account to admin, and solved the lab.

```http
POST /my-account/change-email HTTP/2
Content-Type: text/plain;charset=UTF-8

{"email":"test@gmail.com","roleid":2}
-> 200 OK (response JSON updated roleid to 2)
```

## 2. Why It Broke (Root Cause)

- **Mass Assignment (Over-posting):** The server blindly mapped incoming JSON keys onto the internal user object without an allowlist, letting me overwrite a privileged field.
- **Vertical privilege escalation:** Changing `roleid` promoted a regular user into an admin. Returning `roleid` in the API response also leaked the exact property name.

## 3. Production Fix (.NET / Azure / Web)

Bind incoming JSON to a narrow input DTO and map only allowed fields:

```csharp
public record UpdateEmailRequest(string Email);
public record ProfileResponse(string Username, string Email);

app.MapPost("/my-account/change-email", async (
    UpdateEmailRequest req,
    ClaimsPrincipal principal,
    AppDbContext db,
    CancellationToken ct) =>
{
    var userId = principal.FindFirstValue(ClaimTypes.NameIdentifier);
    var user = await db.Users.FirstOrDefaultAsync(u => u.Id == userId, ct);
    if (user is null) return Results.NotFound();

    // Only copy fields the user is allowed to change
    user.Email = req.Email;
    await db.SaveChangesAsync(ct);

    return Results.Ok(new ProfileResponse(user.Username, user.Email));
}).RequireAuthorization();
```

Never bind request bodies directly to EF Core entities, and never return internal fields like `RoleId` unless the caller needs them.

## 4. AI & Agentic Twist

- **Broad tool schemas invite mass assignment:** An MCP tool like `update_profile(fields: object)` lets prompt injection slip in privileged keys (`roleid`, `isAdmin`, `tier`) the exact same way.
- **Lock down tool schemas:** Define only safe editable fields with `additionalProperties: false`, and enforce field allowlists again in server code.

## 5. Key Takeaways

- Hiding a field from the UI form does not stop attackers from adding it to the JSON request.
- Always use narrow input/output DTOs instead of binding raw JSON to database models.
- Lock down MCP tool schemas with explicit properties and `additionalProperties: false`.
