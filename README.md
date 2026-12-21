# JP // AI & Security Lab

Static-first Next.js (App Router) + TypeScript + Tailwind CSS + local Markdown curriculum tracker and security lab blog. Zero database, zero auth overhead, instant Vercel deploys.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Daily Learning Workflow

1. **Break a lab** (PortSwigger Web Security Academy, Azure sandbox, Gandalf, Crucible).
2. **Debrief with AI**: copy the prompt from `/workflow` (or [`AI_TUTOR_PROMPT.md`](./AI_TUTOR_PROMPT.md)) so AI quizzes you before helping format your notes.
3. **Scaffold a writeup**:

```bash
npm run new-post -- --module p1-auth-access --title "PortSwigger: User ID Controlled by Request Parameter"
```

Optional flags: `--source`, `--tags "portswigger,idor"`, `--lab-url "https://..."`, `--draft`, `--dry-run`.

4. **Write** using the **Break → Root Cause → Production Fix → AI/Agentic Twist → Key Takeaways** structure inside the new file under `content/posts/`.
5. **Update progress** in `src/data/curriculum.ts` (flip `done: true` on finished labs and update module `status`: `todo` | `in_progress` | `done`).
6. **Publish**: `git add . && git commit -m "lab: ..." && git push`.

## Security Defaults Included

- Raw HTML inside Markdown stays disabled (`allowDangerousHtml` off in `src/lib/markdown.ts`), so XSS payloads in writeups render as escaped text.
- Baseline security headers in `next.config.ts` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy-Report-Only`). Once you verify zero violations in browser DevTools, switch the CSP header from `-Report-Only` to `Content-Security-Policy`.

## Deploy to Vercel (2 Minutes)

1. Push this directory to a GitHub repository.
2. In Vercel, click **Add New → Project** and import the repository.
3. Keep defaults (Framework: Next.js, Build Command: `next build`, no environment variables needed).
4. Click **Deploy**. Every `git push` publishes new writeups automatically.
