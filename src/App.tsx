import { useEffect, useState } from 'react';
import { AppointmentSection } from './components/AppointmentSection';
import { ArchiveSection } from './components/ArchiveSection';
import { CoursesSection } from './components/CoursesSection';
import { Footer } from './components/Footer';
import { Header, type ThemeMode } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HonorsSection } from './components/HonorsSection';
import { OfficeHoursModal } from './components/OfficeHoursModal';
import type { SavedBooking } from './utils/portfolio';
import { playSoftTick } from './utils/sound';

const THEME_STORAGE_KEY = 'meera_portfolio_theme';
const SOUND_STORAGE_KEY = 'meera_portfolio_sound';
const BOOKINGS_STORAGE_KEY = 'meera_portfolio_bookings';

function readInitialTheme(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'paper' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'paper';
}

function readInitialSound(): boolean {
  try {
    const stored = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (stored === 'true') return true;
    if (stored === 'false') return false;
  } catch {
    // Ignore storage access errors
  }
  return false;
}

function readInitialBookings(): SavedBooking[] {
  try {
    const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(readInitialSound);
  const [officeHoursOpen, setOfficeHoursOpen] = useState(false);
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>(readInitialBookings);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, String(soundEnabled));
    } catch {
      // Ignore storage access errors
    }
  }, [soundEnabled]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(savedBookings));
    } catch {
      // Ignore storage access errors
    }
  }, [savedBookings]);

  const handleThemeChange = (next: ThemeMode) => {
    setTheme(next);
    playSoftTick(soundEnabled);
  };

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playSoftTick(true);
      }
      return next;
    });
  };

  const handleSaveBooking = (booking: SavedBooking) => {
    setSavedBookings((prev) => [booking, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-200">
      <Header
        theme={theme}
        onThemeChange={handleThemeChange}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenOfficeHours={() => setOfficeHoursOpen(true)}
      />

      <main>
        <HeroSection
          soundEnabled={soundEnabled}
          onOpenOfficeHours={() => setOfficeHoursOpen(true)}
        />
        <AppointmentSection soundEnabled={soundEnabled} />
        <CoursesSection soundEnabled={soundEnabled} />
        <ArchiveSection soundEnabled={soundEnabled} />
        <HonorsSection soundEnabled={soundEnabled} />
      </main>

      <Footer
        theme={theme}
        onThemeChange={handleThemeChange}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenOfficeHours={() => setOfficeHoursOpen(true)}
      />

      <OfficeHoursModal
        open={officeHoursOpen}
        soundEnabled={soundEnabled}
        savedBookings={savedBookings}
        onSaveBooking={handleSaveBooking}
        onClose={() => setOfficeHoursOpen(false)}
      />
    </div>
  );
}
