import type { OrbitMode } from '../data/portfolioData';

export interface BookingInput {
  slotId: string;
  fullName: string;
  email: string;
  affiliation: string;
  topic: string;
  note: string;
}

export interface BookingErrors {
  slotId?: string;
  fullName?: string;
  email?: string;
  affiliation?: string;
}

export interface SavedBooking extends BookingInput {
  id: string;
  slotLabel: string;
  createdAt: string;
}

/**
 * Formats an animated hero metric value with optional decimal precision and suffix.
 */
export function formatMetricValue(
  target: number,
  progress: number,
  decimals = 0,
  suffix = ''
): string {
  const clamped = Math.max(0, Math.min(1, progress));
  const eased = 1 - Math.pow(1 - clamped, 3);
  const current = target * eased;
  const formatted = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
  return `${formatted}${suffix}`;
}

/**
 * Computes SVG strokeDashoffset for a circular progress gauge.
 */
export function computeGaugeOffset(percent: number, radius: number): number {
  const clamped = Math.max(0, Math.min(100, percent));
  const circumference = 2 * Math.PI * radius;
  return circumference * (1 - clamped / 100);
}

/**
 * Returns which portrait orbital layers should be visible for a given mode.
 */
export function getOrbitVisibility(mode: OrbitMode): {
  dial: boolean;
  pulse: boolean;
  orbits: boolean;
  sweep: boolean;
} {
  return {
    dial: mode === 'All' || mode === 'Dial',
    pulse: mode === 'All' || mode === 'Pulse',
    orbits: mode === 'All' || mode === 'Orbits',
    sweep: mode === 'All' || mode === 'Sweep',
  };
}

/**
 * Validates the Office Hours mentoring request form.
 */
export function validateBooking(input: BookingInput): BookingErrors {
  const errors: BookingErrors = {};
  if (!input.slotId.trim()) {
    errors.slotId = 'Please select a 30-minute slot.';
  }
  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const email = input.email.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.affiliation.trim().length < 2) {
    errors.affiliation = 'Please include your branch, year, or college.';
  }
  return errors;
}

/**
 * Computes 3D perspective tilt angles from pointer position inside a card.
 */
export function computeCardTilt(
  offsetX: number,
  offsetY: number,
  width: number,
  height: number,
  maxDeg = 5
): { rotateX: number; rotateY: number } {
  if (width <= 0 || height <= 0) {
    return { rotateX: 0, rotateY: 0 };
  }
  const nx = Math.max(-1, Math.min(1, (offsetX / width) * 2 - 1));
  const ny = Math.max(-1, Math.min(1, (offsetY / height) * 2 - 1));
  return {
    rotateX: Number((-ny * maxDeg).toFixed(2)),
    rotateY: Number((nx * maxDeg).toFixed(2)),
  };
}

/**
 * Wraps an archive lightbox index cleanly in either direction.
 */
export function wrapIndex(current: number, delta: number, length: number): number {
  if (length <= 0) return 0;
  return (current + delta + length) % length;
}
