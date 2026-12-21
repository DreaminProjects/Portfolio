import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto flex h-[104px] max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-16">
        {/* Left Wordmark */}
        <a href="#top" className="flex items-baseline gap-3">
          <span className="text-[40px] font-bold leading-none tracking-[-2px] text-[var(--foreground)]">
            k<span className="text-[var(--primary)]">.</span>
          </span>
          <span className="hidden text-[12px] font-medium tracking-wide text-[var(--muted-foreground)] min-[1051px]:inline">
            {PROFILE.name.toLowerCase()}
          </span>
        </a>

        {/* Center Nav */}
        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link-underline text-[14px] font-medium text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenResume}
            className="rounded-[6px] border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-[13px] font-medium text-[var(--foreground)] transition hover:-translate-y-0.5 hover:bg-[var(--secondary)]"
          >
            Résumé ↗
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {menuOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--card)] px-6 py-4 md:hidden">
          <div className="mb-2 text-[12px] font-medium text-[var(--muted-foreground)]">
            {PROFILE.name.toLowerCase()}
          </div>
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2 py-2 text-[14px] font-medium text-[var(--foreground)] hover:bg-[var(--secondary)]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
