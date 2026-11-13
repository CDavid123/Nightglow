// The player's record, worked out from the saved games each time it is shown.
// Nothing extra is stored, so the numbers can never disagree with the games.

import {MAX_GUESSES, type Game} from './game';

export type Stats = {
  /** Finished games, won or lost. */
  played: number;
  won: number;
  /** Wins on consecutive days, up to today. */
  streak: number;
  bestStreak: number;
  /** Wins by number of guesses: index 0 is a win in one guess. */
  distribution: number[];
  lost: number;
};

/** `today` is today's puzzle number; puzzle numbers are one per calendar day. */
export function computeStats(games: Record<number, Game>, today: number): Stats {
  const distribution = Array.from({length: MAX_GUESSES}, () => 0);
  let lost = 0;
  const wonNumbers = new Set<number>();
  // Saved keys come back from JSON as strings, so they are turned into numbers.
  for (const [key, game] of Object.entries(games)) {
    if (game.status === 'won') {
      wonNumbers.add(Number(key));
      distribution[game.guesses.length - 1]! += 1;
    } else if (game.status === 'lost') {
      lost += 1;
    }
  }

  const runEndingAt = (number: number) => {
    let length = 0;
    while (wonNumbers.has(number - length)) length += 1;
    return length;
  };
  // Until today's game is finished, yesterday's streak still stands.
  const isTodayOpen = (games[today]?.status ?? 'playing') === 'playing';
  const streak = runEndingAt(isTodayOpen ? today - 1 : today);
  const bestStreak = Math.max(0, ...[...wonNumbers].map(runEndingAt));

  return {played: wonNumbers.size + lost, won: wonNumbers.size, streak, bestStreak, distribution, lost};
}
