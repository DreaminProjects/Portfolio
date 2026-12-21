import { X } from 'lucide-react';
import { useEffect } from 'react';
import { EXPERIENCES, PROFILE, PROJECTS, TOOLKIT_CARDS } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--foreground)]/40 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="resume-modal relative max-h-[90vh] w-full max-w-[740px] overflow-y-auto rounded-[20px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
          <div>
            <span className="text-[10px] font-semibold tracking-[0.14em] text-[var(--muted-foreground)] uppercase">
              CURRICULUM VITAE
            </span>
            <h3
              id="resume-modal-title"
              className="mt-1 text-[28px] font-bold tracking-[-0.8px] text-[var(--foreground)]"
            >
              {PROFILE.name}
            </h3>
            <p className="mt-1 text-[13px] text-[var(--muted-foreground)]">
              {PROFILE.role} · {PROFILE.location} · {PROFILE.phone}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--border)] bg-[var(--background)] p-2 text-[var(--foreground)] transition hover:bg-[var(--secondary)]"
            aria-label="Close résumé"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-[14px] leading-relaxed">
          {/* Profile */}
          <section>
            <h4 className="text-[11px] font-semibold tracking-[0.12em] text-[var(--primary)] uppercase">
              Profile
            </h4>
            <p className="mt-1.5 text-[var(--foreground)]">
              Motivated Computer Science graduate with strong practical experience in full-stack web and mobile development (MERN, Spring Boot, Flutter Clean Architecture, Salesforce, and Computer Vision). Passionate about building scalable, maintainable systems that deliver long-term business value.
            </p>
          </section>

          {/* Experience & Education */}
          <section>
            <h4 className="text-[11px] font-semibold tracking-[0.12em] text-[var(--primary)] uppercase">
              Experience &amp; Education
            </h4>
            <div className="mt-2 space-y-3">
              {EXPERIENCES.map((exp) => (
                <div key={exp.title} className="rounded-[10px] border border-[var(--border)] bg-[var(--background)] p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <strong className="text-[var(--foreground)]">{exp.title} — {exp.org}</strong>
                    <span className="text-[12px] text-[var(--muted-foreground)]">{exp.meta}</span>
                  </div>
                  <p className="mt-1 text-[13px] text-[var(--muted-foreground)]">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Toolkit */}
          <section>
            <h4 className="text-[11px] font-semibold tracking-[0.12em] text-[var(--primary)] uppercase">
              Technical Toolkit
            </h4>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {TOOLKIT_CARDS.map((card) => (
                <div key={card.id} className="rounded-[10px] border border-[var(--border)] bg-[var(--background)] p-3">
                  <div className="text-[11px] font-semibold text-[var(--foreground)]">{card.eyebrow}</div>
                  <div className="mt-1 text-[13px] text-[var(--muted-foreground)]">
                    {card.items.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section>
            <h4 className="text-[11px] font-semibold tracking-[0.12em] text-[var(--primary)] uppercase">
              Selected Projects
            </h4>
            <ul className="mt-2 space-y-1.5 text-[13px] text-[var(--foreground)]">
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <strong>{p.title}</strong> — {p.description}
                </li>
              ))}
            </ul>
          </section>

          {/* Beyond & Languages */}
          <div className="grid gap-4 border-t border-[var(--border)] pt-4 sm:grid-cols-2">
            <div>
              <h4 className="text-[11px] font-semibold tracking-[0.12em] text-[var(--primary)] uppercase">
                Beyond Development
              </h4>
              <p className="mt-1 text-[13px] text-[var(--muted-foreground)]">
                Chess, Startups, Problem Solving, Travel, Hiking
              </p>
            </div>
            <div>
              <h4 className="text-[11px] font-semibold tracking-[0.12em] text-[var(--primary)] uppercase">
                Languages
              </h4>
              <p className="mt-1 text-[13px] text-[var(--muted-foreground)]">
                English and Nepali
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t border-[var(--border)] pt-5">
          <a
            href={`mailto:${PROFILE.email}`}
            className="rounded-[6px] bg-[var(--primary)] px-5 py-2.5 text-[13px] font-medium text-[var(--primary-foreground)] transition hover:-translate-y-0.5"
          >
            Contact Krishna ↗
          </a>
        </div>
      </div>
    </div>
  );
}
