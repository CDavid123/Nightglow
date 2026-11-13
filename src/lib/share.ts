// The text a player copies to show their result without giving the city away.

import {MAX_GUESSES, type Game} from './game';

// One moon per guess, waxing as the game goes on. A win ends on a full moon.
const WAXING = ['🌒', '🌓', '🌓', '🌔', '🌔', '🌔'];

/** For a finished game: the puzzle number, the score, the moons and the link. */
export function shareText(number: number, game: Game, url: string): string {
  const isWon = game.status === 'won';
  const used = game.guesses.length;
  const moons = WAXING.slice(0, used).map((moon, index) => (isWon && index === used - 1 ? '🌕' : moon));
  return `Nightglow #${number} ${isWon ? used : 'X'}/${MAX_GUESSES}\n${moons.join('')}\n${url}`;
}
