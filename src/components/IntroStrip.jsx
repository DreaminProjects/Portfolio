import { PROFILE } from '../data/portfolioData';

export default function IntroStrip() {
  return (
    <div className="border-y border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-5 sm:px-10 lg:px-16">
        <p className="text-[11px] tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
          DEVELOPER BY CRAFT. <strong className="font-semibold text-[var(--foreground)]">PROBLEM SOLVER BY NATURE.</strong>
        </p>

        <div className="flex items-center gap-6 text-[13px] font-medium text-[var(--foreground)]">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--primary)]"
          >
            GitHub ↗
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--primary)]"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </div>
  );
}
