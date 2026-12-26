import { Globe, MapPin } from 'lucide-react';
import { useState } from 'react';
import { MASCOT_QUIPS, PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  const [quipIdx, setQuipIdx] = useState(0);
  const [tilt, setTilt] = useState(0);

  function handlePoke() {
    setQuipIdx((prev) => (prev + 1) % MASCOT_QUIPS.length);
    setTilt((prev) => (prev === 0 ? -6 : prev === -6 ? 6 : 0));
  }

  return (
    <section id="top" className="mx-auto max-w-[1440px] px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1.38fr_1fr] lg:gap-16 min-[1400px]:min-h-[600px]">
        {/* Left Column */}
        <div className="hero-enter">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
            <span className="text-[9px] font-semibold tracking-[0.14em] text-[var(--foreground)] uppercase">
              {PROFILE.statusBadge}
            </span>
          </div>

          <p className="mt-7 text-[15px] font-medium text-[var(--muted-foreground)]">
            Hello, I’m Krishna ↗
          </p>

          <h1 className="mt-3 text-[clamp(42px,4.6vw,68px)] font-bold leading-[1.03] tracking-[-3.1px] text-[var(--foreground)]">
            Turning ideas into <span className="serif-word font-normal">meaningful</span> systems
            <span className="text-[var(--primary)]">.</span>
          </h1>

          <p className="mt-6 max-w-[540px] text-[16px] leading-[1.65] text-[var(--muted-foreground)]">
            A full-stack developer with a business-minded approach. I build thoughtful digital experiences that solve real problems.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-[6px] bg-[var(--primary)] px-6 py-3 text-[14px] font-medium text-[var(--primary-foreground)] transition hover:-translate-y-0.5"
            >
              Explore my work ↓
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-[6px] border border-[var(--border)] bg-[var(--card)] px-6 py-3 text-[14px] font-medium text-[var(--foreground)] transition hover:-translate-y-0.5 hover:bg-[var(--secondary)]"
            >
              Let’s talk ↗
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-[12px] text-[var(--muted-foreground)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--primary)]" />
              {PROFILE.location}
            </span>
            <span className="text-[var(--border)]">/</span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-[var(--primary)]" />
              {PROFILE.availability}
            </span>
          </div>
        </div>

        {/* Right Column: Interactive Mascot Area */}
        <div className="relative flex flex-col items-center justify-center py-6">
          {/* Decorative { } */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-8 left-4 -rotate-[14deg] select-none text-[36px] font-light text-[var(--border)] sm:left-8"
          >
            &#123; &#125;
          </span>

          {/* Handwritten note */}
          <span
            aria-hidden="true"
            className="serif-word pointer-events-none absolute top-2 right-2 rotate-[6deg] text-[17px] text-[var(--muted-foreground)] sm:right-6"
          >
            a small companion, big on curiosity ↘
          </span>

          {/* Interactive Sage Mascot + Miniature Keyboard */}
          <button
            type="button"
            onClick={handlePoke}
            style={{ transform: `rotate(${tilt}deg)` }}
            className="mascot-float group relative mt-6 cursor-pointer rounded-3xl p-4 transition-transform duration-300 focus:outline-none"
            aria-label="Poke companion mascot"
          >
            <svg
              viewBox="0 0 260 220"
              className="h-[220px] w-[260px] drop-shadow-sm"
              aria-hidden="true"
            >
              {/* Soft ground shadow */}
              <ellipse cx="130" cy="196" rx="88" ry="12" fill="oklch(88.1% 0.013 85 / 0.55)" />

              {/* Waving arm */}
              <path
                d="M64 118 C44 104, 38 84, 52 74 C64 66, 76 80, 78 98"
                fill="oklch(85% 0.055 130)"
                stroke="oklch(36% 0.037 126)"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Rounded Clay Block Body */}
              <rect
                x="72"
                y="58"
                width="104"
                height="112"
                rx="28"
                fill="oklch(88% 0.052 128)"
                stroke="oklch(36% 0.037 126)"
                strokeWidth="3"
              />

              {/* Inner face highlight */}
              <rect
                x="84"
                y="70"
                width="80"
                height="56"
                rx="16"
                fill="oklch(94% 0.028 128)"
              />

              {/* Eyes */}
              <circle cx="109" cy="96" r="5.5" fill="oklch(25.5% 0.018 80)" />
              <circle cx="139" cy="96" r="5.5" fill="oklch(25.5% 0.018 80)" />
              <circle cx="111" cy="94" r="1.8" fill="#fff" />
              <circle cx="141" cy="94" r="1.8" fill="#fff" />

              {/* Smile */}
              <path
                d="M115 110 Q124 118 133 110"
                fill="none"
                stroke="oklch(25.5% 0.018 80)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />

              {/* Feet */}
              <rect x="94" y="166" width="20" height="16" rx="8" fill="oklch(36% 0.037 126)" />
              <rect x="134" y="166" width="20" height="16" rx="8" fill="oklch(36% 0.037 126)" />

              {/* Miniature Mechanical Keyboard */}
              <g transform="translate(132, 148) rotate(-8)">
                <rect
                  x="0"
                  y="0"
                  width="92"
                  height="38"
                  rx="8"
                  fill="oklch(99.4% 0.005 85)"
                  stroke="oklch(36% 0.037 126)"
                  strokeWidth="2.5"
                />
                {/* Keys */}
                {[10, 26, 42, 58, 74].map((x) => (
                  <rect key={`r1-${x}`} x={x} y="8" width="10" height="8" rx="2" fill="oklch(88.1% 0.013 85)" />
                ))}
                <rect x="10" y="21" width="18" height="8" rx="2" fill="oklch(88.1% 0.013 85)" />
                <rect x="32" y="21" width="34" height="8" rx="2" fill="oklch(43% 0.055 131)" />
                <rect x="70" y="21" width="14" height="8" rx="2" fill="oklch(93.3% 0.035 55)" />
              </g>
            </svg>
          </button>

          {/* Caption below mascot */}
          <div className="mt-2 flex flex-col items-center text-center">
            <div className="h-5 w-px bg-[var(--border)]" />
            <p className="serif-word mt-2 text-[19px] text-[var(--foreground)]">
              {MASCOT_QUIPS[quipIdx]}
            </p>
            <button
              type="button"
              onClick={handlePoke}
              className="mt-1.5 text-[12px] font-medium text-[var(--primary)] transition hover:underline"
            >
              poke me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
