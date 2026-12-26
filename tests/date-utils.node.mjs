// Run with Node.js 22.16+: node --experimental-strip-types --test tests/date-utils.node.mjs
import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { formatDate, getDaysInMonth, getToday } from '../src/utils/dateUtils.ts';

test('February contains exactly 28 or 29 consecutive days', () => {
  for (const [year, count] of [[2023, 28], [2024, 29], [2100, 28], [2000, 29]]) {
    assert.deepEqual(getDaysInMonth(year, 1), Array.from({ length: count }, (_, i) => i + 1));
  }
});

test('calendar keys preserve local day and zero-based month across the year boundary', () => {
  assert.equal(getDaysInMonth(2026, 11).at(-1), 31);
  assert.equal(getDaysInMonth(2027, 0).at(-1), 31);
  assert.equal(getDaysInMonth(2027, 3).at(-1), 30);
  assert.equal(formatDate(2026, 11, 31), '2026-12-31');
  assert.equal(formatDate(2027, 0, 1), '2027-01-01');
  assert.equal(formatDate(2024, 1, 29), '2024-02-29');
});

test('today uses local calendar fields rather than UTC', (t) => {
  const instant = new Date('2026-12-31T23:30:00Z');
  t.mock.timers.enable({ apis: ['Date'], now: instant });
  assert.deepEqual(getToday(), {
    year: instant.getFullYear(), month: instant.getMonth(), day: instant.getDate(),
  });
});
