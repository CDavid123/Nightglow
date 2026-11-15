// The text a player copies to show their result without giving the city away.

import {MAX_GUESSES, type Game} from './game';

// One moon per guess, waxing as the game goes on. A win ends on a full moon.
const WAXING = ['🌒', '🌓', '🌓', '🌔', '🌔', '🌔'];

/** The game's own address for the share text. The site is built with a relative base, so it is resolved against the current page. */
export function siteUrl(base: string, here: string): string {
  return new URL(base, here).href;
}

function scoreAndMoons(game: Game): {score: string; moons: string} {
  const isWon = game.status === 'won';
  const used = game.guesses.length;
  const moons = WAXING.slice(0, used).map((moon, index) => (isWon && index === used - 1 ? '🌕' : moon));
  return {score: `${isWon ? used : 'X'}/${MAX_GUESSES}`, moons: moons.join('')};
}

/** For a finished game: the puzzle number, the score, the moons and the link. */
export function shareText(number: number, game: Game, url: string): string {
  const {score, moons} = scoreAndMoons(game);
  return `Nightglow #${number} ${score}\n${moons}\n${url}`;
}

/** For a finished day of several games: one line per city, in the order played, and the link. */
export function dayShareText(day: number, games: readonly Game[], url: string): string {
  const lines = games.map(game => {
    const {score, moons} = scoreAndMoons(game);
    return `${score} ${moons}`;
  });
  return `Nightglow day ${day}\n${lines.join('\n')}\n${url}`;
}
