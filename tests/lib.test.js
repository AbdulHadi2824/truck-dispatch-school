import assert from 'node:assert/strict';
import test from 'node:test';
import { diagnose, lastWeek } from '../src/lib/calls.js';
import { EMPTY, clean, currentDay, nextLesson, toggle } from '../src/lib/progress.js';
import { bestMove, realRate } from '../src/lib/rates.js';
import { calendar, drift } from '../src/lib/season.js';
import { callTimes, clock, halfHourInPakistan, pakistanGap } from '../src/lib/time.js';

test('real rate counts empty miles', () => {
  assert.equal(realRate(1100, 328, 90).toFixed(2), '2.63');
  assert.equal(bestMove(2.63, 1.9), 'Take it');
  assert.equal(bestMove(2.13, 1.9), 'Ask for more');
  assert.equal(bestMove(1.34, 1.9), 'Say no');
  assert.equal(bestMove(7.46, 1.9, true), 'Say no');
});

test('Pakistan is 10 hours ahead of New York in winter and 9 in summer', () => {
  assert.equal(pakistanGap(new Date('2026-12-23T12:00:00Z')), 600);
  assert.equal(pakistanGap(new Date('2026-07-01T12:00:00Z')), 540);
  assert.equal(pakistanGap(new Date('2026-12-31T20:30:45Z')), 600);
});

test('clock and calling window', () => {
  assert.equal(clock(0), '12:00 am');
  assert.equal(clock(720), '12:00 pm');
  assert.equal(clock(-30), '11:30 pm');
  assert.equal(halfHourInPakistan(new Date('2026-12-23T17:10:00Z')), 44);
  assert.deepEqual(
    callTimes(1320, 600).map((z) => z.status),
    ['Best', 'OK', 'OK', 'OK'],
  );
  assert.deepEqual(
    callTimes(1080, 600).map((z) => z.status),
    ['OK', 'Too early', 'Too early', 'Too early'],
  );
  assert.equal(callTimes(1140 - 720, 600)[0].status, 'Too late');
});

test('seasons', () => {
  assert.equal(calendar(new Date(2026, 11, 23)), 'winter');
  assert.equal(calendar(new Date(2026, 6, 1)), 'summer');
  assert.equal(drift('summer', 20, 1).flatMap((l) => l.f).length, 0);
  assert.equal(drift('winter', 20, 1).flatMap((l) => l.f).length, 40);
});

test('call log finds the weak step', () => {
  const night = (...n) => [{ date: '2026-12-23', n, note: '' }];
  assert.equal(diagnose([]).head, 'Log your calls here');
  assert.equal(diagnose(night(10, 0, 0, 0, 0)).head, 'Too early to tell');
  assert.equal(diagnose(night(60, 0, 0, 0, 0)).head, 'Too few people are answering');
  assert.equal(diagnose(night(60, 10, 1, 0, 0)).head, 'They answer, then hang up');
  assert.equal(diagnose(night(60, 10, 5, 2, 0)).head, 'They talk, but nobody tries you');
  assert.equal(diagnose(night(60, 10, 5, 2, 1)).head, 'Your list and opener are working');
  const dates = ['2026-12-16', '2026-12-17', '2026-12-23'].map((date) => ({ date }));
  assert.equal(lastWeek(dates, new Date(2026, 11, 23)).length, 2);
});

test('progress survives missing and damaged saves', () => {
  assert.equal(clean(null), EMPTY);
  assert.equal(clean({ version: 9 }), EMPTY);
  const p = clean({ version: 1, daysDone: [1, 'x'], cards: null, calls: [{ date: '2026-12-23' }] });
  assert.deepEqual(p.daysDone, [1]);
  assert.deepEqual(p.cards, { s: [], w: [] });
  assert.deepEqual(p.calls, []);
});

test('current day and suggested lesson', () => {
  const days = [
    { n: 1, v: [1] },
    { n: 2, v: [3] },
    { n: 3, v: [] },
  ];
  assert.equal(currentDay(days, []), 1);
  assert.equal(currentDay(days, [1, 3]), 2);
  assert.equal(currentDay(days, [1, 2, 3]), 3);
  assert.equal(nextLesson(days, 1, [1], 3), 3);
  assert.equal(nextLesson(days, 3, [1, 3], 3), 2);
  assert.equal(nextLesson(days, 3, [1, 2, 3], 3), 1);
  assert.deepEqual(toggle([1, 2], 2), [1]);
});
