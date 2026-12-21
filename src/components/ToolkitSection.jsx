import { Code2, Database, Sparkles, Terminal } from 'lucide-react';
import { TOOLKIT_CARDS } from '../data/portfolioData';

const ICONS = {
  code: Code2,
  terminal: Terminal,
  database: Database,
  sparkles: Sparkles,
};

export default function ToolkitSection() {
  return (
    <section
      id="toolkit"
      className="border-t border-[var(--border)] bg-[var(--background)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
              03 / MY TOOLKIT
            </span>
            <h2 className="mt-2.5 text-[42px] font-bold leading-[1.08] tracking-[-1.5px] text-[var(--foreground)]">
              The tools behind <span className="serif-word font-normal">the thinking.</span>
            </h2>
          </div>

          <p className="max-w-[340px] text-[14px] leading-relaxed text-[var(--muted-foreground)] md:text-right">
            The right tool for the right problem. Always room to learn something new.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLKIT_CARDS.map((card) => {
            const Icon = ICONS[card.icon];
            return (
              <div
                key={card.id}
                style={{ backgroundColor: card.bgVar }}
                className="skill-card-offset flex flex-col justify-between rounded-[14px] border border-[var(--border)] p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[var(--primary)]" />
                    <span className="text-[16px] font-light text-[var(--muted-foreground)]">+</span>
                  </div>

                  <span className="mt-6 block text-[10px] font-semibold tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
                    {card.eyebrow}
                  </span>
                  <h3 className="mt-1 text-[21px] font-bold tracking-[-0.4px] text-[var(--foreground)]">
                    {card.title}
                  </h3>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[var(--border)]/60 pt-4 text-[13px] font-medium text-[var(--foreground)]">
                  {card.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
