import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Mind Map', href: '#mind-map' },
  { label: 'AI Engine', href: '#how-it-thinks' },
  { label: 'Assistant UI', href: '#assistant-interface' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Journey', href: '#customer-journey' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#25332B]/10 bg-[#F8F7F1]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3.5">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#153F2E] whitespace-nowrap shrink-0"
        >
          AI-SIPS
        </a>

        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-6 text-sm font-medium text-[#25332B]/80 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-150 hover:border-[#153F2E] hover:text-[#153F2E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#responsible-ai"
            className="hidden rounded-lg bg-[#153F2E] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#286B4A] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Responsible AI
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#25332B]/15 bg-white text-[#25332B] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#25332B]/10 bg-[#F8F7F1] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-[#25332B] hover:text-[#153F2E]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#responsible-ai"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex w-fit rounded-lg bg-[#153F2E] px-4 py-2 text-xs font-semibold text-white"
            >
              Responsible AI
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
