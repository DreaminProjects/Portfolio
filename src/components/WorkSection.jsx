import { PROJECTS, PROFILE } from '../data/portfolioData';
import ProjectIllustration from './ProjectIllustration';
import Reveal from './Reveal';

export default function WorkSection({ onSelectProject }) {
  return (
    <section id="work" className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="text-[11px] font-semibold tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
            01 / SELECTED WORK
          </span>
          <h2 className="mt-2.5 text-[42px] font-bold leading-[1.08] tracking-[-1.5px] text-[var(--foreground)]">
            A few things <span className="serif-word font-normal">I’ve built.</span>
          </h2>
        </div>

        <p className="max-w-[340px] text-[14px] leading-relaxed text-[var(--muted-foreground)] md:text-right">
          Real problems. Thoughtful solutions. From the first idea to the last detail.
        </p>
      </div>

      {/* 3x2 Project Cards Grid */}
      <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, index) => (
          <Reveal key={project.id} delay={(index % 3) * 90} className="h-full">
          <article
            key={project.id}
            onClick={() => onSelectProject(project)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(project);
              }
            }}
            tabIndex={0}
            role="button"
            className="project-card group flex h-full cursor-pointer flex-col rounded-[16px] border border-[var(--border)] bg-[var(--card)] p-4 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
          >
            <div className="relative">
              <ProjectIllustration type={project.artType} bgVar={project.bgVar} />
              <span
                aria-hidden="true"
                className="image-open absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[14px] text-[var(--foreground)] shadow-sm"
              >
                ↗
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between px-1 pt-5 pb-1">
              <div>
                <span className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold tracking-[0.12em] text-[var(--muted-foreground)] uppercase">
                    {project.eyebrow}
                  </span>
                  {project.status && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)] px-2 py-0.5 text-[10px] font-semibold text-[var(--foreground)]">
                      <span className={`h-1.5 w-1.5 rounded-full ${project.status === 'Live' ? 'live-dot bg-[var(--primary)]' : 'bg-[var(--muted-foreground)]'}`} />
                      {project.status}
                    </span>
                  )}
                </span>
                <h3 className="mt-1.5 text-[21px] font-bold tracking-[-0.4px] text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)]">
                  {project.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--muted-foreground)]">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[var(--secondary)] px-2.5 py-1 text-[11px] font-medium text-[var(--foreground)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="flex shrink-0 items-center gap-3 text-[12px] font-medium">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[var(--foreground)] underline decoration-[var(--border)] underline-offset-4 transition hover:text-[var(--primary)] hover:decoration-[var(--primary)]"
                    >
                      Visit live ↗
                    </a>
                  )}
                  <span className="text-[var(--primary)]">Case study →</span>
                </span>
              </div>
            </div>
          </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 text-center">
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--foreground)] underline decoration-[var(--border)] underline-offset-4 transition hover:text-[var(--primary)] hover:decoration-[var(--primary)]"
        >
          More experiments live on GitHub ↗
        </a>
      </div>
    </section>
  );
}
