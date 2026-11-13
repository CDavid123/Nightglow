import {describe, expect, it} from 'vitest';
import {countdownToMidnight, puzzleNumber, scheduleIndex} from './daily';

// Dates are built from local parts, the same way the game reads them.
const local = (y: number, m: number, d: number, h = 12, min = 0) => new Date(y, m - 1, d, h, min);

describe('puzzleNumber', () => {
  it('is 1 on launch day, at any hour', () => {
    expect(puzzleNumber(local(2026, 11, 11, 0, 0))).toBe(1);
    expect(puzzleNumber(local(2026, 11, 11, 23, 59))).toBe(1);
  });
  it('moves on at local midnight', () => {
    expect(puzzleNumber(local(2026, 11, 12, 0, 0))).toBe(2);
  });
  it('counts across a month and a year end', () => {
    expect(puzzleNumber(local(2026, 12, 1))).toBe(21);
    expect(puzzleNumber(local(2027, 1, 1))).toBe(52);
  });
  it('does not skip or repeat around a daylight saving change', () => {
    // Clocks change on 28 March 2027 in Europe and 14 March 2027 in the US.
    for (const [month, day] of [[3, 13], [3, 27]] as const) {
      const before = puzzleNumber(local(2027, month, day));
      expect(puzzleNumber(local(2027, month, day + 1))).toBe(before + 1);
      expect(puzzleNumber(local(2027, month, day + 2))).toBe(before + 2);
    }
  });
});

describe('scheduleIndex', () => {
  it('starts at the first puzzle and wraps around', () => {
    expect(scheduleIndex(1, 5)).toBe(0);
    expect(scheduleIndex(5, 5)).toBe(4);
    expect(scheduleIndex(6, 5)).toBe(0);
  });
  it('stays in range for a date before launch', () => {
    expect(scheduleIndex(0, 5)).toBe(4);
  });
});

describe('countdownToMidnight', () => {
  it('counts down to the next local midnight', () => {
    expect(countdownToMidnight(local(2026, 11, 12, 16, 17))).toBe('07:43:00');
    expect(countdownToMidnight(new Date(2026, 10, 12, 23, 59, 59))).toBe('00:00:01');
  });
});
