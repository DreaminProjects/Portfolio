import { EXPERIENCES, INTERESTS } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-[var(--border)] bg-[var(--background)]"
    >
      <div className="mx-auto grid max-w-[1440px] gap-16 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:gap-[100px] lg:px-16 lg:py-24">
        {/* Left Column: Bio & Interests */}
        <div>
          <span className="text-[11px] font-semibold tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
            02 / THE PERSON BEHIND THE CODE
          </span>

          <h2 className="mt-2.5 text-[42px] font-bold leading-[1.08] tracking-[-1.5px] text-[var(--foreground)]">
            Curiosity first. <span className="serif-word font-normal">Purpose always.</span>
          </h2>

          <p className="serif-word mt-6 text-[24px] text-[var(--primary)]">
            “Live the present.”
          </p>

          <p className="mt-4 text-[15px] leading-[1.75] text-[var(--muted-foreground)]">
            I’m Krishna, a computing graduate in Kathmandu who enjoys connecting technology with the way businesses actually work. I’m an enthusiastic person, always learning and looking to serve business ventures with thoughtful planning. Right now, I’m focused on growing myself — as a developer and as a person.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {INTERESTS.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-[13px] font-medium text-[var(--foreground)]"
              >
                <span className="text-[var(--primary)]">{item.icon}</span>
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: Vertical Timeline */}
        <div className="border-l border-[var(--border)] pl-8 space-y-10">
          {EXPERIENCES.map((exp) => (
            <div key={exp.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[37px] h-2.5 w-2.5 rounded-full border-2 border-[var(--background)] bg-[var(--primary)]"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] font-semibold tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
                  {exp.eyebrow}
                </span>
                <span className="rounded-full bg-[var(--secondary)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--foreground)]">
                  {exp.meta}
                </span>
              </div>

              <h3 className="mt-2 text-[20px] font-bold tracking-[-0.4px] text-[var(--foreground)]">
                {exp.title}
              </h3>
              <p className="text-[13px] font-medium text-[var(--primary)]">{exp.org}</p>
              <p className="mt-2 text-[14px] leading-[1.65] text-[var(--muted-foreground)]">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
