import { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { COURSES } from '../data/portfolioData';
import { computeGaugeOffset } from '../utils/portfolio';
import { playChime } from '../utils/sound';

interface CoursesSectionProps {
  soundEnabled: boolean;
}

const GAUGE_RADIUS = 58;
const GAUGE_CIRCUMFERENCE = 2 * Math.PI * GAUGE_RADIUS;

export function CoursesSection({ soundEnabled }: CoursesSectionProps) {
  const [selectedId, setSelectedId] = useState(COURSES[0].id);
  const [animatedPercent, setAnimatedPercent] = useState(COURSES[0].clarityIndex);

  const activeCourse = COURSES.find((c) => c.id === selectedId) ?? COURSES[0];

  useEffect(() => {
    setAnimatedPercent(0);
    const id = requestAnimationFrame(() => {
      setAnimatedPercent(activeCourse.clarityIndex);
    });
    return () => cancelAnimationFrame(id);
  }, [activeCourse.id, activeCourse.clarityIndex]);

  const strokeDashoffset = computeGaugeOffset(animatedPercent, GAUGE_RADIUS);

  return (
    <section id="courses" className="scroll-mt-28 border-b border-[var(--border-hairline)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-[var(--ink-muted)]">
              02. Core Courses
            </p>
            <h2 className="font-display mt-2 text-balance text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.15] font-medium tracking-tight text-[var(--ink)]">
              Computing Foundations Taught With Clarity
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[var(--ink-muted)] sm:text-right">
            Select a course card to animate its clarity gauge and hear its chime.
          </p>
        </div>

        {/* Courses grid: 2x2 selector cards + Detail panel */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:items-stretch">
          {/* Left: 2x2 selectable course tabs */}
          <div
            role="tablist"
            aria-label="Choose core course"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {COURSES.map((course) => {
              const selected = course.id === activeCourse.id;
              return (
                <button
                  key={course.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setSelectedId(course.id);
                    playChime(soundEnabled, course.chimeFreq, 0.22);
                  }}
                  className={`sheen-card group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    selected
                      ? 'border-[var(--accent)] bg-[var(--surface)] shadow-sm'
                      : 'border-[var(--border-hairline)] bg-[var(--surface)]/55 hover:-translate-y-0.5 hover:border-[var(--accent)]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs font-medium text-[var(--accent)]">
                        {course.index} · {course.code}
                      </span>
                      {selected && soundEnabled && (
                        <Volume2
                          className="h-3.5 w-3.5 text-[var(--accent)] opacity-80"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h3 className="font-display mt-3 text-xl leading-snug font-medium text-[var(--ink)]">
                      {course.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[var(--ink-muted)]">{course.term}</p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3.5 text-xs">
                    <span className="text-[var(--ink-muted)]">Pass Rate</span>
                    <span className="font-mono-tabular font-semibold text-[var(--accent)]">
                      {course.passRate}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Detail panel with animated clarity gauge */}
          <div
            role="tabpanel"
            className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-7 sm:p-8"
          >
            <div className="flex flex-col items-start gap-7 sm:flex-row sm:items-center">
              {/* Animated SVG Clarity Index Gauge */}
              <div className="relative h-36 w-36 shrink-0">
                <svg
                  viewBox="0 0 140 140"
                  role="img"
                  aria-label={`${activeCourse.title} clarity index ${activeCourse.clarityIndex} percent`}
                  className="h-full w-full -rotate-90"
                >
                  <circle
                    cx="70"
                    cy="70"
                    r={GAUGE_RADIUS}
                    fill="none"
                    stroke="var(--border-hairline)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r={GAUGE_RADIUS - 10}
                    fill="none"
                    stroke="var(--ring-faint)"
                    strokeWidth="1"
                    strokeDasharray="2 5"
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r={GAUGE_RADIUS}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={GAUGE_CIRCUMFERENCE}
                    strokeDashoffset={strokeDashoffset}
                    style={{
                      transition: 'stroke-dashoffset 680ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                </svg>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-mono-tabular text-2xl font-semibold text-[var(--ink)]">
                    {activeCourse.clarityIndex}%
                  </span>
                  <span className="text-[11px] font-medium text-[var(--ink-muted)]">
                    Clarity Index
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[var(--accent)]">
                  {activeCourse.highlight}
                </p>
                <h3 className="font-display mt-2 text-2xl leading-snug font-medium text-[var(--ink)]">
                  {activeCourse.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.66] text-[var(--ink-muted)]">
                  {activeCourse.description}
                </p>
              </div>
            </div>

            {/* Syllabus topic cards */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {activeCourse.topics.map((topic) => (
                <div
                  key={topic}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)]/70 px-4 py-3 text-xs leading-snug font-medium text-[var(--ink)]"
                >
                  {topic}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
