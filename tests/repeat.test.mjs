import assert from 'node:assert/strict';
import test from 'node:test';
import { nextDueDate } from '../src/repeat.js';

test('the next day, week and month', () => {
  assert.equal(nextDueDate('2026-12-31', 'Daily', '2026-12-31'), '2027-01-01');
  assert.equal(nextDueDate('2026-12-28', 'Weekly', '2026-12-28'), '2027-01-04');
  assert.equal(nextDueDate('2026-12-15', 'Monthly', '2026-12-15'), '2027-01-15');
});

test('a short month gets its last day', () => {
  assert.equal(nextDueDate('2026-01-31', 'Monthly', '2026-01-31'), '2026-02-28');
  assert.equal(nextDueDate('2028-01-31', 'Monthly', '2028-01-31'), '2028-02-29');
});

test('a late task skips the dates that have passed', () => {
  assert.equal(nextDueDate('2026-03-01', 'Daily', '2026-03-10'), '2026-03-10');
  assert.equal(nextDueDate('2026-03-02', 'Weekly', '2026-03-17'), '2026-03-23');
  assert.equal(nextDueDate('2026-01-31', 'Monthly', '2026-03-05'), '2026-03-31');
});

test('finishing early still moves to the next date', () => {
  assert.equal(nextDueDate('2026-03-10', 'Weekly', '2026-03-05'), '2026-03-17');
});
