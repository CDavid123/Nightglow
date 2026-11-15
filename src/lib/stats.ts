// The player's record, worked out from the saved games each time it is shown.
// Nothing extra is stored, so the numbers can never disagree with the games.

import {dayOfPuzzle, puzzleNumbersForDay} from './daily';
import {MAX_GUESSES, type Game} from './game';

export type Stats = {
  /** Finished games, won or lost. */
  played: number;
  won: number;
  /** Days in a row with at least one win, up to today. */
  streak: number;
  bestStreak: number;
  /** Wins by number of guesses: index 0 is a win in one guess. */
  distribution: number[];
  lost: number;
};

/** `today` is today's day number. A day counts toward the streak when at least one of its puzzles was won. */
export function computeStats(games: Record<number, Game>, today: number): Stats {
  const distribution = Array.from({length: MAX_GUESSES}, () => 0);
  let lost = 0;
  const wonNumbers = new Set<number>(); // puzzle numbers won
  const wonDays = new Set<number>();
  // Saved keys come back from JSON as strings, so they are turned into numbers.
  for (const [key, game] of Object.entries(games)) {
    if (game.status === 'won') {
      wonNumbers.add(Number(key));
      wonDays.add(dayOfPuzzle(Number(key)));
      distribution[game.guesses.length - 1]! += 1;
    } else if (game.status === 'lost') {
      lost += 1;
    }
  }

  const runEndingAt = (day: number) => {
    let length = 0;
    while (wonDays.has(day - length)) length += 1;
    return length;
  };
  // Until today's puzzles are all finished without a win, yesterday's streak still stands.
  const todayNumbers = puzzleNumbersForDay(today);
  const finishedToday = todayNumbers.filter(number => (games[number]?.status ?? 'playing') !== 'playing').length;
  const isTodayOpen = !wonDays.has(today) && finishedToday < todayNumbers.length;
  const streak = runEndingAt(isTodayOpen ? today - 1 : today);
  const bestStreak = Math.max(0, ...[...wonDays].map(runEndingAt));

  return {played: wonNumbers.size + lost, won: wonNumbers.size, streak, bestStreak, distribution, lost};
}
