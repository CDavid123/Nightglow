import {describe, expect, it} from 'vitest';
import {makeGuess, newGame, stageOf, type Game} from './game';

const play = (cityIds: string[], answer = 'paris'): Game =>
  cityIds.reduce((game, id) => {
    const outcome = makeGuess(game, id, answer);
    return outcome.ok ? outcome.game : game;
  }, newGame());

describe('makeGuess', () => {
  it('wins on the right city', () => {
    expect(play(['lyon', 'paris'])).toEqual({guesses: ['lyon', 'paris'], status: 'won'});
  });
  it('wins on the sixth guess', () => {
    expect(play(['a', 'b', 'c', 'd', 'e', 'paris']).status).toBe('won');
  });
  it('loses after six wrong guesses', () => {
    expect(play(['a', 'b', 'c', 'd', 'e', 'f']).status).toBe('lost');
  });
  it('refuses a repeated city without using a guess', () => {
    const outcome = makeGuess(play(['lyon']), 'lyon', 'paris');
    expect(outcome).toEqual({ok: false, reason: 'duplicate'});
  });
  it('refuses guesses after the game is over', () => {
    expect(makeGuess(play(['paris']), 'lyon', 'paris')).toEqual({ok: false, reason: 'finished'});
  });
});

describe('stageOf', () => {
  it('starts at the dimmest stage and brightens with each wrong guess', () => {
    expect(stageOf(newGame())).toBe(0);
    expect(stageOf(play(['a', 'b']))).toBe(2);
    expect(stageOf(play(['a', 'b', 'c', 'd', 'e']))).toBe(5);
  });
  it('shows everything once the game is over', () => {
    expect(stageOf(play(['paris']))).toBe(5);
    expect(stageOf(play(['a', 'b', 'c', 'd', 'e', 'f']))).toBe(5);
  });
});
