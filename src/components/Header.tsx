import { useEffect, useState } from 'react';
import { GraduationCap, Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export type ThemeMode = 'paper' | 'dark';

interface HeaderProps {
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenOfficeHours: () => void;
}

const NAV_LINKS = [
  { href: '#appointment', label: 'Appointment' },
  { href: '#courses', label: 'Courses' },
  { href: '#archive', label: 'Archive' },
  { href: '#honors', label: 'Honors' },
];

export function Header({
  theme,
  onThemeChange,
  soundEnabled,
  onToggleSound,
  onOpenOfficeHours,
}: HeaderProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.max(0, Math.min(1, window.scrollY / total)));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40">
      {/* Institution utility bar */}
      <div className="bg-[var(--banner-bg)] text-[var(--banner-ink)] transition-colors duration-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 sm:px-8">
          <p className="flex min-w-0 items-center gap-2 text-xs font-medium tracking-tight">
            <GraduationCap className="h-3.5 w-3.5 shrink-0 opacity-85" aria-hidden="true" />
            <span className="truncate">
              <strong className="font-semibold">{PROFILE.institution}</strong>
              <span className="hidden opacity-65 sm:inline">
                {' '}
                · {PROFILE.location}
              </span>
            </span>
          </p>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Mute interface sounds' : 'Enable interface sounds'}
              className="inline-flex h-7 items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-2.5 text-[11px] font-medium whitespace-nowrap transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="h-3 w-3 shrink-0" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3 w-3 shrink-0 opacity-80" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Muted'}</span>
            </button>

            <div
              role="group"
              aria-label="Color theme"
              className="inline-flex h-7 items-center rounded-md border border-white/20 bg-black/15 p-0.5"
            >
              <button
                type="button"
                aria-pressed={theme === 'paper'}
                onClick={() => onThemeChange('paper')}
                className={`inline-flex h-full items-center gap-1 rounded-[4px] px-2 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                  theme === 'paper'
                    ? 'bg-white text-[#14201b] shadow-xs'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                <Sun className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Paper</span>
              </button>
              <button
                type="button"
                aria-pressed={theme === 'dark'}
                onClick={() => onThemeChange('dark')}
                className={`inline-flex h-full items-center gap-1 rounded-[4px] px-2 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                  theme === 'dark'
                    ? 'bg-[#0d1311] text-[#eaf1ee] shadow-xs'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                <Moon className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Dark</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Primary 3-zone navigation bar */}
      <div className="relative border-b border-[var(--border-hairline)] bg-[var(--surface)]/92 backdrop-blur-md transition-colors duration-200">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-5 sm:h-16 sm:px-8">
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            {PROFILE.shortName}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[var(--ink-muted)] md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[var(--accent)] after:transition-transform hover:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenOfficeHours}
              className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold tracking-tight text-[var(--accent-ink)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] cursor-pointer"
            >
              Office Hours
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink)] md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Scroll progress indicator */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] w-full bg-transparent"
        >
          <div
            className="h-full origin-left bg-[var(--accent)] transition-transform duration-75"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[var(--border-hairline)] bg-[var(--surface)] px-5 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--accent-soft)]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
