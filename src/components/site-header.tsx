"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/curriculum", label: "Track" },
  { href: "/posts", label: "Notes" },
  { href: "/workflow", label: "Workflow" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-[#09090b]/95 backdrop-blur">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 h-13 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-mono text-sm font-medium tracking-tight text-[#f4f4f5] hover:text-sky-400 transition-colors shrink-0"
        >
          <span translate="no">JP / Sec Lab</span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`px-2 py-1 rounded text-xs sm:text-sm transition-colors ${
                  isActive
                    ? "text-[#f4f4f5] font-medium"
                    : "text-[#a1a1aa] hover:text-[#f4f4f5]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
