// The rules of one round, as plain data and pure functions.

export const MAX_GUESSES = 6;

export type GameStatus = 'playing' | 'won' | 'lost';

export type Game = {
  /** City ids, in the order they were guessed. */
  guesses: string[];
  status: GameStatus;
};

export const newGame = (): Game => ({guesses: [], status: 'playing'});

export type GuessOutcome =
  | {ok: true; game: Game}
  | {ok: false; reason: 'finished' | 'duplicate'};

/** Apply one guess. A repeated city is refused and does not use up a guess. */
export function makeGuess(game: Game, cityId: string, answerId: string): GuessOutcome {
  if (game.status !== 'playing') return {ok: false, reason: 'finished'};
  if (game.guesses.includes(cityId)) return {ok: false, reason: 'duplicate'};
  const guesses = [...game.guesses, cityId];
  const status: GameStatus =
    cityId === answerId ? 'won' : guesses.length >= MAX_GUESSES ? 'lost' : 'playing';
  return {ok: true, game: {guesses, status}};
}

/**
 * Which of the six brightness stages to show, from 0 to 5. Each wrong guess
 * moves one stage on; a finished game shows everything.
 */
export function stageOf(game: Game): number {
  if (game.status !== 'playing') return MAX_GUESSES - 1;
  return Math.min(game.guesses.length, MAX_GUESSES - 1);
}
