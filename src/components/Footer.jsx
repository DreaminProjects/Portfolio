import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row sm:px-10 lg:px-16">
        <a href="#top" className="text-[18px] font-bold tracking-tight text-[var(--foreground)]">
          krishna<span className="text-[var(--primary)]">.</span>
        </a>

        <p className="text-[12px] text-[var(--muted-foreground)]">
          © 2026 Krishna Bhandari · Built with intention.
        </p>

        <div className="flex items-center gap-4 text-[var(--foreground)]">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-md p-1.5 transition hover:bg-[var(--secondary)] hover:text-[var(--primary)]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-md p-1.5 transition hover:bg-[var(--secondary)] hover:text-[var(--primary)]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="rounded-md p-1.5 transition hover:bg-[var(--secondary)] hover:text-[var(--primary)]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="rounded-md border border-[var(--border)] p-1.5 transition hover:bg-[var(--secondary)] hover:text-[var(--primary)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
