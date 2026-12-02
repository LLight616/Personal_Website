interface TopNavProps {
  onOpenResume: () => void;
}

export function TopNav({ onOpenResume }: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E6E6E8]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        <a
          href="#about"
          className="font-display-editorial text-xl font-bold uppercase tracking-[0.14em] text-[#141414] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] rounded px-1"
        >
          ROHAN
        </a>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-5 sm:gap-8"
        >
          <a
            href="#about"
            className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.16em] text-[#6B6B70] hover:text-[#1E40AF] transition-colors duration-150 underline-offset-4 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] rounded px-0.5"
          >
            ABOUT
          </a>
          <a
            href="#work"
            className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.16em] text-[#6B6B70] hover:text-[#1E40AF] transition-colors duration-150 underline-offset-4 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] rounded px-0.5"
          >
            WORK
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.16em] text-[#6B6B70] hover:text-[#1E40AF] transition-colors duration-150 underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] rounded px-0.5"
          >
            RESUME
          </button>
          <a
            href="#contact"
            className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.16em] text-[#6B6B70] hover:text-[#1E40AF] transition-colors duration-150 underline-offset-4 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] rounded px-0.5"
          >
            CONTACT
          </a>
        </nav>
      </div>
    </header>
  );
}
