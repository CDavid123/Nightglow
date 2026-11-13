import {expect, test} from 'vitest';
import type {Game} from './game';
import {computeStats} from './stats';

const won = (guesses: number): Game => ({guesses: Array.from({length: guesses}, (_, i) => `c${i}`), status: 'won'});
const lost: Game = {guesses: ['a', 'b', 'c', 'd', 'e', 'f'], status: 'lost'};
const playing: Game = {guesses: ['a'], status: 'playing'};

test('no games gives zeros', () => {
  expect(computeStats({}, 5)).toEqual({played: 0, won: 0, streak: 0, bestStreak: 0, distribution: [0, 0, 0, 0, 0, 0], lost: 0});
});

test('counts finished games and ignores one in progress', () => {
  const stats = computeStats({1: won(3), 2: lost, 3: won(3), 4: won(1), 5: playing}, 5);
  expect(stats.played).toBe(4);
  expect(stats.won).toBe(3);
  expect(stats.lost).toBe(1);
  expect(stats.distribution).toEqual([1, 0, 2, 0, 0, 0]);
});

test('the streak holds while today is unfinished and grows on a win', () => {
  expect(computeStats({3: won(2), 4: won(2), 5: playing}, 5).streak).toBe(2);
  expect(computeStats({3: won(2), 4: won(2)}, 5).streak).toBe(2);
  expect(computeStats({3: won(2), 4: won(2), 5: won(4)}, 5).streak).toBe(3);
});

test('a loss or a missed day resets the streak but not the best', () => {
  expect(computeStats({1: won(2), 2: won(2), 3: won(2), 4: lost, 5: won(1)}, 5)).toMatchObject({streak: 1, bestStreak: 3});
  expect(computeStats({1: won(2), 2: won(2), 5: lost}, 5)).toMatchObject({streak: 0, bestStreak: 2});
  expect(computeStats({1: won(2), 2: won(2)}, 5)).toMatchObject({streak: 0, bestStreak: 2});
});
