// The sentence a screen reader speaks after a guess. The guess rows show the
// same facts to the eye; this says them to someone who cannot see the rows.

import type {City} from './cities';
import type {Game} from './game';
import {bearingDegrees, compassWords, distanceKm, formatDistance} from './geo';

/** `game` is the game after the guess; `guess` is the city just guessed. */
export function announceGuess(game: Game, guess: City, answer: City, units: 'km' | 'mi'): string {
  if (game.status === 'won') return `Correct. The city is ${answer.name}, ${answer.country}.`;
  const hint = `${guess.name} is ${formatDistance(distanceKm(guess, answer), units)} away. The answer is to the ${compassWords(bearingDegrees(guess, answer))}.`;
  return game.status === 'lost' ? `${hint} Out of guesses. The city was ${answer.name}, ${answer.country}.` : hint;
}
