import { useState } from 'react';
import { Building2, MapPin } from 'lucide-react';
import { APPOINTMENT_TABS, PROFILE } from '../data/portfolioData';
import { playSoftTick } from '../utils/sound';

interface AppointmentSectionProps {
  soundEnabled: boolean;
}

export function AppointmentSection({ soundEnabled }: AppointmentSectionProps) {
  const [activeTabId, setActiveTabId] = useState<'role' | 'duties' | 'department'>('role');
  const activeTab = APPOINTMENT_TABS.find((t) => t.id === activeTabId) ?? APPOINTMENT_TABS[0];

  return (
    <section id="appointment" className="scroll-mt-28 border-b border-[var(--border-hairline)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-[var(--ink-muted)]">
              01. Academic Appointment
            </p>
            <h2 className="font-display mt-2 text-balance text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.15] font-medium tracking-tight text-[var(--ink)]">
              {PROFILE.institution}
            </h2>
          </div>

          <p className="inline-flex items-center gap-1.5 text-sm text-[var(--ink-muted)] whitespace-nowrap shrink-0">
            <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </p>
        </div>

        {/* Appointment card */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-7 sm:p-10 lg:grid-cols-[260px_1fr] lg:gap-12">
          {/* Circular DYPCOEI institutional seal */}
          <div className="flex flex-col items-center justify-center text-center">
            <div className="relative flex h-44 w-44 items-center justify-center">
              <svg
                viewBox="0 0 180 180"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="90"
                  cy="90"
                  r="84"
                  fill="none"
                  stroke="var(--ring-faint)"
                  strokeWidth="1"
                />
                <g className="orbit-cw">
                  <circle
                    cx="90"
                    cy="90"
                    r="76"
                    fill="none"
                    stroke="var(--ring-line)"
                    strokeWidth="1.2"
                    strokeDasharray="3 8"
                  />
                </g>
                <g className="orbit-sweep-arc">
                  <circle
                    cx="90"
                    cy="90"
                    r="69"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="68 400"
                  />
                </g>
              </svg>

              <div className="flex flex-col items-center justify-center">
                <Building2 className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                <span className="font-display mt-2 text-lg font-semibold tracking-wide text-[var(--ink)]">
                  DYPCOEI
                </span>
                <span className="mt-0.5 text-[10px] font-medium tracking-[0.14em] text-[var(--ink-muted)]">
                  VARALE · PUNE
                </span>
              </div>
            </div>

            <p className="mt-3 text-xs font-medium text-[var(--accent)]">
              Associate Professor &amp; Curriculum Lead
            </p>
          </div>

          {/* Right: Tabs + 2x2 Key-Value Grid */}
          <div>
            <div
              role="tablist"
              aria-label="Inspect appointment and duties at DYPCOEI"
              className="grid grid-cols-3 border-b border-[var(--border-hairline)]"
            >
              {APPOINTMENT_TABS.map((tab) => {
                const selected = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveTabId(tab.id);
                      playSoftTick(soundEnabled);
                    }}
                    className={`relative pb-3.5 text-center text-sm font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      selected
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {tab.label}
                    {selected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[var(--accent)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div role="tabpanel" className="pt-7">
              <h3 className="font-display text-2xl font-medium tracking-tight text-[var(--ink)] sm:text-[1.75rem]">
                {activeTab.heading}
              </h3>
              <p className="mt-3 max-w-2xl text-[15px] leading-[1.68] text-[var(--ink-muted)]">
                {activeTab.description}
              </p>

              <dl className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {activeTab.details.map((item) => (
                  <div
                    key={item.term}
                    className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)]/70 px-5 py-4"
                  >
                    <dt className="text-xs text-[var(--ink-muted)]">{item.term}</dt>
                    <dd className="mt-1 text-sm font-semibold text-[var(--ink)]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
