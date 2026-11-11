// Which puzzle is today's? Everyone gets a new one at their own local midnight.

/** Puzzle 1 runs on this local calendar date. */
export const LAUNCH = {year: 2026, month: 11, day: 11};

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/**
 * The puzzle number for the calendar date shown on the player's device.
 * Only the local year, month and day are read, and the two dates are compared
 * as UTC midnights. That makes every day exactly 24 hours apart, so daylight
 * saving changes cannot skip or repeat a puzzle.
 */
export function puzzleNumber(now: Date): number {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const launch = Date.UTC(LAUNCH.year, LAUNCH.month - 1, LAUNCH.day);
  return Math.round((today - launch) / MS_PER_DAY) + 1;
}

/** Position of a puzzle number in a schedule that wraps around when it runs out. */
export function scheduleIndex(number: number, scheduleLength: number): number {
  return (((number - 1) % scheduleLength) + scheduleLength) % scheduleLength;
}
