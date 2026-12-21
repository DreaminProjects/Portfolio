import { Check, X } from 'lucide-react';
import { useEffect } from 'react';
import ProjectIllustration from './ProjectIllustration';

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKey(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--foreground)]/40 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
    >
      <div
        className="case-modal relative max-h-[90vh] w-full max-w-[720px] overflow-y-auto rounded-[20px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[10px] font-semibold tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
              {project.eyebrow}
            </span>
            <h3
              id="case-modal-title"
              className="mt-1 text-[28px] font-bold tracking-[-0.8px] text-[var(--foreground)]"
            >
              {project.title}
            </h3>
            <p className="serif-word mt-1 text-[20px] text-[var(--primary)]">
              {project.modalTagline}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--border)] bg-[var(--background)] p-2 text-[var(--foreground)] transition hover:bg-[var(--secondary)]"
            aria-label="Close case study"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5">
          <ProjectIllustration type={project.artType} bgVar={project.bgVar} compact={false} />
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <h4 className="text-[11px] font-semibold tracking-[0.12em] text-[var(--muted-foreground)] uppercase">
              The problem
            </h4>
            <p className="mt-2 text-[14px] leading-[1.65] text-[var(--foreground)]">
              {project.problem}
            </p>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold tracking-[0.12em] text-[var(--muted-foreground)] uppercase">
              My approach
            </h4>
            <p className="mt-2 text-[14px] leading-[1.65] text-[var(--foreground)]">
              {project.approach}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-[12px] border border-[var(--border)] bg-[var(--background)] p-4">
          <h4 className="text-[11px] font-semibold tracking-[0.12em] text-[var(--muted-foreground)] uppercase">
            Inside the project
          </h4>
          <ul className="mt-3 space-y-2">
            {project.inside.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[13px] text-[var(--foreground)]">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--primary)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[var(--secondary)] px-3 py-1 text-[11px] font-medium text-[var(--foreground)]"
              >
                {tag}
              </span>
            ))}
          </div>

          {project.links.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-[6px] bg-[var(--primary)] px-4 py-2 text-[12px] font-medium text-[var(--primary-foreground)] transition hover:-translate-y-0.5"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>

        <p className="mt-4 text-[11px] text-[var(--muted-foreground)]">
          Visual: a conceptual illustration, not a product screenshot.
        </p>
      </div>
    </div>
  );
}
