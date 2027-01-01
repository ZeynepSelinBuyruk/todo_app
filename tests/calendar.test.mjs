import assert from 'node:assert/strict';
import test from 'node:test';
import { monthOf, monthTitle, moveMonth, weeksOf } from '../src/calendar.js';

test('weeks start on Monday and have 7 days', () => {
  const weeks = weeksOf({ year: 2026, month: 2 }); // 1 March 2026 is a Sunday
  assert.deepEqual(weeks[0], [null, null, null, null, null, null, '2026-03-01']);
  assert.equal(weeks[1][0], '2026-03-02');
  assert.ok(weeks.every((week) => week.length === 7));
  assert.equal(weeks.flat().filter(Boolean).length, 31);
});

test('February has 29 days in a leap year', () => {
  assert.equal(weeksOf({ year: 2028, month: 1 }).flat().filter(Boolean).at(-1), '2028-02-29');
  assert.equal(weeksOf({ year: 2026, month: 1 }).flat().filter(Boolean).at(-1), '2026-02-28');
});

test('moving past December changes the year', () => {
  assert.deepEqual(moveMonth({ year: 2026, month: 11 }, 1), { year: 2027, month: 0 });
  assert.deepEqual(moveMonth({ year: 2027, month: 0 }, -1), { year: 2026, month: 11 });
});

test('month of a date and its title', () => {
  assert.deepEqual(monthOf('2026-03-15'), { year: 2026, month: 2 });
  assert.equal(monthTitle({ year: 2026, month: 2 }), 'March 2026');
});
