import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Journey', href: '#customer-journey' },
  { label: '4R Model', href: '#crm-4r' },
  { label: 'Architecture', href: '#architecture' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#26352C]/10 bg-[#F7F5EE]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3.5">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#174D35] whitespace-nowrap shrink-0"
        >
          Innisfree AI-SIPS
        </a>

        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-6 text-sm font-medium text-[#26352C]/80 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-150 hover:border-[#174D35] hover:text-[#174D35]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#responsible-ai"
            className="hidden rounded-lg bg-[#174D35] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#123d2a] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Trust &amp; Ethics
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#26352C]/15 bg-white text-[#26352C] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#26352C]/10 bg-[#F7F5EE] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-[#26352C] hover:text-[#174D35]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#responsible-ai"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex w-fit rounded-lg bg-[#174D35] px-4 py-2 text-xs font-semibold text-white"
            >
              Trust &amp; Ethics
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
