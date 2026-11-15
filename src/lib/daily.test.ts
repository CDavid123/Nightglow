import {describe, expect, it} from 'vitest';
import {countdownToMidnight, dayNumber, dayOfPuzzle, PER_DAY, puzzleNumbersForDay, scheduleIndex, SWITCH_DAY} from './daily';

// Dates are built from local parts, the same way the game reads them.
const local = (y: number, m: number, d: number, h = 12, min = 0) => new Date(y, m - 1, d, h, min);

describe('dayNumber', () => {
  it('is 1 on launch day, at any hour', () => {
    expect(dayNumber(local(2026, 11, 11, 0, 0))).toBe(1);
    expect(dayNumber(local(2026, 11, 11, 23, 59))).toBe(1);
  });
  it('moves on at local midnight', () => {
    expect(dayNumber(local(2026, 11, 12, 0, 0))).toBe(2);
  });
  it('counts across a month and a year end', () => {
    expect(dayNumber(local(2026, 12, 1))).toBe(21);
    expect(dayNumber(local(2027, 1, 1))).toBe(52);
  });
  it('does not skip or repeat around a daylight saving change', () => {
    // Clocks change on 28 March 2027 in Europe and 14 March 2027 in the US.
    for (const [month, day] of [[3, 13], [3, 27]] as const) {
      const before = dayNumber(local(2027, month, day));
      expect(dayNumber(local(2027, month, day + 1))).toBe(before + 1);
      expect(dayNumber(local(2027, month, day + 2))).toBe(before + 2);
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

describe('puzzlesForDay', () => {
  it('gives one puzzle a day before the switch, numbered like the day', () => {
    for (let day = 1; day < SWITCH_DAY; day++) expect(puzzleNumbersForDay(day)).toEqual([day]);
  });
  it('gives PER_DAY puzzles a day from the switch, carrying on where the numbers stopped', () => {
    expect(PER_DAY).toBe(3);
    expect(puzzleNumbersForDay(SWITCH_DAY)).toEqual([6, 7, 8]);
    expect(puzzleNumbersForDay(SWITCH_DAY + 1)).toEqual([9, 10, 11]);
  });
  it('never repeats or skips a puzzle number across the switch', () => {
    const all = Array.from({length: 30}, (_, i) => puzzleNumbersForDay(i + 1)).flat();
    expect(all).toEqual(Array.from({length: all.length}, (_, i) => i + 1));
  });
  it('maps every puzzle back to its day', () => {
    for (let day = 1; day <= 30; day++) for (const number of puzzleNumbersForDay(day)) expect(dayOfPuzzle(number)).toBe(day);
  });
  it('switches on 16 November 2026', () => {
    expect(dayNumber(local(2026, 11, 15))).toBe(SWITCH_DAY - 1);
    expect(dayNumber(local(2026, 11, 16))).toBe(SWITCH_DAY);
  });
});
