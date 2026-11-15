// Which puzzle is today's? Everyone gets a new one at their own local midnight.

/** Puzzle 1 runs on this local calendar date. */
export const LAUNCH = {year: 2026, month: 11, day: 11};

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** From this day on, the game gives PER_DAY cities a day instead of one (2026-11-16). */
export const SWITCH_DAY = 6;
export const PER_DAY = 3;

/**
 * The day number for the calendar date shown on the player's device: 1 on
 * launch day. Only the local year, month and day are read, and the two dates
 * are compared as UTC midnights. That makes every day exactly 24 hours apart,
 * so daylight saving changes cannot skip or repeat a day.
 */
export function dayNumber(now: Date): number {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const launch = Date.UTC(LAUNCH.year, LAUNCH.month - 1, LAUNCH.day);
  return Math.round((today - launch) / MS_PER_DAY) + 1;
}

/**
 * The puzzle numbers played on a day. Before SWITCH_DAY a day has one puzzle and
 * its number is the day number. From SWITCH_DAY on a day has PER_DAY puzzles, and
 * numbering carries on from where it stopped, so no earlier puzzle changes.
 */
export function puzzleNumbersForDay(day: number): number[] {
  if (day < SWITCH_DAY) return [day];
  const first = SWITCH_DAY + (day - SWITCH_DAY) * PER_DAY;
  return Array.from({length: PER_DAY}, (_, index) => first + index);
}

/** The day a puzzle belongs to: the inverse of puzzleNumbersForDay. */
export function dayOfPuzzle(puzzle: number): number {
  return puzzle < SWITCH_DAY ? puzzle : SWITCH_DAY + Math.floor((puzzle - SWITCH_DAY) / PER_DAY);
}

/** Position of a puzzle number in a schedule that wraps around when it runs out. */
export function scheduleIndex(number: number, scheduleLength: number): number {
  return (((number - 1) % scheduleLength) + scheduleLength) % scheduleLength;
}

/** Time left until the next local midnight, as hours:minutes:seconds. */
export function countdownToMidnight(now: Date): string {
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const seconds = Math.max(0, Math.ceil((midnight.getTime() - now.getTime()) / 1000));
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${pad(Math.floor(seconds / 3600))}:${pad(Math.floor(seconds / 60) % 60)}:${pad(seconds % 60)}`;
}
