export function SiteFooter() {
  return (
    <footer className="border-t border-[#27272a] bg-[#09090b]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#a1a1aa]">
        <p>
          <span className="text-[#f4f4f5] font-medium">Jhon Paul Jaspe</span> ·
          Learning AI &amp; Security in public (.NET · Azure · MCP)
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/jhehey99/ai-sec-lab"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-sky-400 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/jpjaspe"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-sky-400 transition-colors"
          >
            LinkedIn
          </a>
          <span className="font-mono text-[#71717a]">
            Static MDX/MD · CSP Report-Only
          </span>
        </div>
      </div>
    </footer>
  );
}
