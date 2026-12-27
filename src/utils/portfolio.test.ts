import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCardTilt,
  computeGaugeOffset,
  formatMetricValue,
  getOrbitVisibility,
  validateBooking,
  wrapIndex,
} from './portfolio';

test('formatMetricValue formats integer, decimal, and suffix targets across progress', () => {
  assert.equal(formatMetricValue(12, 0), '0');
  assert.equal(formatMetricValue(12, 1), '12');
  assert.equal(formatMetricValue(16, 1, 0, '+'), '16+');
  assert.equal(formatMetricValue(97.8, 1, 1, '%'), '97.8%');
  assert.equal(formatMetricValue(97.8, -0.5, 1, '%'), '0.0%');
});

test('computeGaugeOffset maps percentages to circumference offsets', () => {
  const r = 50;
  const circ = 2 * Math.PI * r;
  assert.equal(Math.round(computeGaugeOffset(0, r)), Math.round(circ));
  assert.equal(Math.round(computeGaugeOffset(100, r)), 0);
  assert.equal(Math.round(computeGaugeOffset(50, r)), Math.round(circ / 2));
});

test('getOrbitVisibility toggles individual or combined portrait layers', () => {
  assert.deepEqual(getOrbitVisibility('All'), {
    dial: true,
    pulse: true,
    orbits: true,
    sweep: true,
  });
  assert.deepEqual(getOrbitVisibility('Dial'), {
    dial: true,
    pulse: false,
    orbits: false,
    sweep: false,
  });
  assert.deepEqual(getOrbitVisibility('Sweep'), {
    dial: false,
    pulse: false,
    orbits: false,
    sweep: true,
  });
});

test('validateBooking rejects missing fields and accepts valid mentoring request', () => {
  const bad = validateBooking({
    slotId: '',
    fullName: 'A',
    email: 'invalid-email',
    affiliation: '',
    topic: 'Data Structures Doubt Session',
    note: '',
  });
  assert.ok(bad.slotId);
  assert.ok(bad.fullName);
  assert.ok(bad.email);
  assert.ok(bad.affiliation);

  const ok = validateBooking({
    slotId: 'mon-jan-04',
    fullName: 'Rohan Deshmukh',
    email: 'rohan@dypcoei.edu.in',
    affiliation: 'SE Computer, DYPCOEI',
    topic: 'Data Structures Doubt Session',
    note: 'Reviewing AVL tree rotations',
  });
  assert.deepEqual(ok, {});
});

test('computeCardTilt bounds angles and handles zero dimensions safely', () => {
  assert.deepEqual(computeCardTilt(50, 50, 0, 100), { rotateX: 0, rotateY: 0 });
  const center = computeCardTilt(100, 100, 200, 200, 6);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);
  const corner = computeCardTilt(200, 0, 200, 200, 6);
  assert.equal(corner.rotateY, 6);
  assert.equal(corner.rotateX, 6);
});

test('wrapIndex cycles forward and backward across gallery bounds', () => {
  assert.equal(wrapIndex(0, -1, 4), 3);
  assert.equal(wrapIndex(3, 1, 4), 0);
  assert.equal(wrapIndex(1, 1, 4), 2);
});
