import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-[var(--border)] bg-[var(--background)]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 px-6 py-20 sm:px-10 md:flex-row md:items-center lg:px-16 lg:py-28">
        <div>
          <div className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
            LET’S MAKE SOMETHING MATTER
          </div>

          <h2 className="mt-4 text-[44px] font-bold leading-[1.03] tracking-[-2px] text-[var(--foreground)] sm:text-[60px]">
            Your idea. <span className="serif-word font-normal">Our next chapter.</span>
          </h2>

          <p className="mt-5 max-w-[490px] text-[15px] leading-[1.65] text-[var(--muted-foreground)]">
            Have a project in mind, an opportunity to share, or just a good conversation? I’d love to hear from you.
          </p>

          <a
            href={`mailto:${PROFILE.email}`}
            className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-medium text-[var(--foreground)] underline decoration-[var(--border)] underline-offset-4 transition hover:text-[var(--primary)] hover:decoration-[var(--primary)]"
          >
            {PROFILE.email} ↗
          </a>
        </div>

        <a
          href={`mailto:${PROFILE.email}`}
          style={{ backgroundColor: 'var(--sage)' }}
          className="contact-circle flex h-[170px] w-[170px] shrink-0 flex-col items-center justify-center rounded-full border border-[var(--border)] text-center shadow-xs"
        >
          <span className="text-[20px] text-[var(--foreground)]">↗</span>
          <span className="mt-1 text-[11px] font-semibold tracking-[0.16em] text-[var(--foreground)] uppercase">
            LET’S TALK
          </span>
        </a>
      </div>
    </section>
  );
}
