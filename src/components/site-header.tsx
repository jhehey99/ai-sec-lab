import Link from "next/link";
import { ShieldCheck } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Overview" },
  { href: "/curriculum", label: "Curriculum" },
  { href: "/posts", label: "Writeups" },
  { href: "/workflow", label: "Workflow" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#27272a] bg-[#09090b]/90 backdrop-blur">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-[#f4f4f5] hover:text-sky-400 transition-colors shrink-0"
        >
          <ShieldCheck className="w-4 h-4 text-sky-400" aria-hidden="true" />
          <span>JP // AI &amp; Sec Lab</span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-2.5 py-1.5 rounded-md text-xs sm:text-sm text-[#a1a1aa] hover:text-[#f4f4f5] hover:bg-[#18181b] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
