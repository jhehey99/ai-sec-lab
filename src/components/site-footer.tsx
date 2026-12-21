export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-800/80">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between gap-4 text-xs text-[#a1a1aa]">
        <span>Jhon Paul Jaspe</span>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/jhehey99/ai-sec-lab"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#f4f4f5] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/jpjaspe"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#f4f4f5] transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
