import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Award, GraduationCap } from 'lucide-react';
import {
  HERO_METRICS,
  MARQUEE_ITEMS,
  ORBIT_MODES,
  PROFILE,
  type OrbitMode,
} from '../data/portfolioData';
import { formatMetricValue, getOrbitVisibility } from '../utils/portfolio';
import { playSoftTick } from '../utils/sound';

interface HeroSectionProps {
  soundEnabled: boolean;
  onOpenOfficeHours: () => void;
}

export function HeroSection({ soundEnabled, onOpenOfficeHours }: HeroSectionProps) {
  const [orbitMode, setOrbitMode] = useState<OrbitMode>('All');
  const [metricProgress, setMetricProgress] = useState(0);
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setMetricProgress(1);
      return;
    }

    const duration = 1150;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(1, elapsed / duration);
      setMetricProgress(p);
      if (p < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const visibility = getOrbitVisibility(orbitMode);
  const repeatedMarquee = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16">
        {/* Split Hero */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,400px)_1fr] lg:gap-16">
          {/* Left: Circular portrait with precision animated SVG orbital rings */}
          <div className="mx-auto flex w-full max-w-[380px] flex-col items-center">
            <div className="relative aspect-square w-full max-w-[360px]">
              {/* Orbital SVG Frame */}
              <svg
                viewBox="0 0 360 360"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                aria-hidden="true"
              >
                {/* Dial ticks layer */}
                {visibility.dial && (
                  <g className="orbit-cw">
                    <circle
                      cx="180"
                      cy="180"
                      r="166"
                      fill="none"
                      stroke="var(--ring-faint)"
                      strokeWidth="1"
                    />
                    <circle
                      cx="180"
                      cy="180"
                      r="158"
                      fill="none"
                      stroke="var(--ring-line)"
                      strokeWidth="1"
                      strokeDasharray="2 10"
                    />
                    {Array.from({ length: 24 }).map((_, i) => {
                      const angle = (i * 15 * Math.PI) / 180;
                      const isMajor = i % 3 === 0;
                      const r1 = isMajor ? 150 : 154;
                      const r2 = 160;
                      return (
                        <line
                          key={i}
                          x1={180 + Math.cos(angle) * r1}
                          y1={180 + Math.sin(angle) * r1}
                          x2={180 + Math.cos(angle) * r2}
                          y2={180 + Math.sin(angle) * r2}
                          stroke="var(--accent)"
                          strokeOpacity={isMajor ? 0.55 : 0.25}
                          strokeWidth={isMajor ? 1.5 : 1}
                        />
                      );
                    })}
                  </g>
                )}

                {/* Pulse breathing ring layer */}
                {visibility.pulse && (
                  <g className="orbit-pulse">
                    <circle
                      cx="180"
                      cy="180"
                      r="142"
                      fill="none"
                      stroke="var(--accent)"
                      strokeOpacity="0.32"
                      strokeWidth="1.25"
                    />
                    <circle
                      cx="180"
                      cy="180"
                      r="174"
                      fill="none"
                      stroke="var(--ring-faint)"
                      strokeWidth="1"
                    />
                  </g>
                )}

                {/* Counter-rotating orbital markers */}
                {visibility.orbits && (
                  <>
                    <g className="orbit-cw">
                      <circle
                        cx="180"
                        cy="180"
                        r="148"
                        fill="none"
                        stroke="var(--ring-line)"
                        strokeWidth="1"
                        strokeDasharray="48 18 8 24"
                      />
                      <circle cx="328" cy="180" r="4.5" fill="var(--accent)" />
                      <circle cx="180" cy="32" r="3" fill="var(--accent)" fillOpacity="0.55" />
                    </g>
                    <g className="orbit-ccw">
                      <circle
                        cx="180"
                        cy="180"
                        r="168"
                        fill="none"
                        stroke="var(--ring-line)"
                        strokeWidth="0.9"
                        strokeDasharray="6 36"
                      />
                      <circle
                        cx="180"
                        cy="348"
                        r="3.5"
                        fill="var(--canvas)"
                        stroke="var(--accent)"
                        strokeWidth="1.5"
                      />
                      <circle cx="38" cy="96" r="2.5" fill="var(--accent)" fillOpacity="0.6" />
                    </g>
                  </>
                )}

                {/* Sweeping arc indicator */}
                {visibility.sweep && (
                  <g className="orbit-sweep-arc">
                    <circle
                      cx="180"
                      cy="180"
                      r="134"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeDasharray="82 760"
                    />
                  </g>
                )}
              </svg>

              {/* Floating academic badges anchored to orbit */}
              <div className="absolute top-7 -left-1 z-10 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] shadow-sm sm:-left-3">
                <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span className="whitespace-nowrap">{PROFILE.badges.left}</span>
              </div>

              <div className="absolute right-0 bottom-8 z-10 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] shadow-sm sm:-right-2">
                <Award className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span className="whitespace-nowrap">{PROFILE.badges.right}</span>
              </div>

              {/* Circular Portrait */}
              <figure className="absolute inset-[14.5%] overflow-hidden rounded-full border-2 border-[var(--surface-elevated)] bg-[var(--surface)] shadow-md">
                {portraitFailed ? (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--accent-soft)] p-6 text-center">
                    <span className="font-display text-3xl font-semibold text-[var(--accent)]">
                      MK
                    </span>
                    <span className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                      {PROFILE.name}
                    </span>
                  </div>
                ) : (
                  <img
                    src={PROFILE.portraitSrc}
                    alt={PROFILE.portraitAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </figure>
            </div>

            {/* Caption & Orbit Selector */}
            <div className="mt-4 text-center">
              <p className="font-display text-base font-semibold text-[var(--ink)]">
                {PROFILE.name}
              </p>
              <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                <span>{PROFILE.designation}</span>
                <span className="mx-1.5 opacity-50" aria-hidden="true">·</span>
                <span>Cabin C-314</span>
                <span className="mx-1.5 opacity-50" aria-hidden="true">·</span>
                <span>{PROFILE.institutionShort}</span>
              </p>

              <div
                role="tablist"
                aria-label="Choose circular portrait animation style"
                className="mt-3 inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)]"
              >
                <span className="mr-0.5 font-medium opacity-80">Orbit:</span>
                {ORBIT_MODES.map((mode) => {
                  const active = orbitMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setOrbitMode(mode);
                        playSoftTick(soundEnabled);
                      }}
                      className={`px-1.5 py-0.5 whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                        active
                          ? 'border-b-[1.5px] border-[var(--accent)] font-semibold text-[var(--accent)]'
                          : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {mode}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Editorial headline & primary CTAs */}
          <div className="flex flex-col items-start">
            <p className="text-sm font-medium text-[var(--accent)]">
              {PROFILE.eyebrow}
            </p>

            <h1 className="font-display mt-3 max-w-xl text-balance text-[clamp(2.5rem,4.5vw,3.7rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[var(--ink)]">
              {PROFILE.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.68] text-[var(--ink-muted)] sm:text-[17px]">
              {PROFILE.lead}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#appointment"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-ink)] whitespace-nowrap transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span>View Role &amp; Courses</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenOfficeHours}
                className="inline-flex items-center gap-1.5 border-b border-[var(--ink)] pb-1 text-sm font-semibold text-[var(--ink)] whitespace-nowrap transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] cursor-pointer"
              >
                <span>Schedule Mentoring</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Full-width 4-column animated metric strip */}
        <div
          className="mt-14 grid grid-cols-2 gap-x-8 gap-y-8 border-y border-[var(--border-hairline)] py-8 sm:grid-cols-4"
          aria-label="Key academic figures"
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.id}>
              <p className="font-display text-3xl font-medium tracking-tight text-[var(--ink)] tabular-nums sm:text-[2.25rem]">
                {formatMetricValue(
                  metric.target,
                  metricProgress,
                  metric.decimals ?? 0,
                  metric.suffix ?? ''
                )}
              </p>
              <p className="mt-1.5 text-sm text-[var(--ink-muted)]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle animated horizontal marquee ribbon */}
      <div
        className="marquee-wrap overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--surface)]/70 py-3.5"
        aria-label="Academic focus highlights"
      >
        <div className="marquee-track flex items-center gap-10 pr-10 text-xs font-medium tracking-wide text-[var(--ink-muted)]">
          {repeatedMarquee.map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex shrink-0 items-center gap-10 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="opacity-45">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
