import {expect, test} from 'vitest';
import type {Game} from './game';
import {dayShareText, shareText, siteUrl} from './share';

const URL = 'https://example.test';

test('a win shows the score and ends on a full moon', () => {
  const text = shareText(142, {guesses: ['a', 'b', 'c'], status: 'won'}, URL);
  expect(text).toBe(`Nightglow #142 3/6\n🌒🌓🌕\n${URL}`);
});

test('a loss shows X and six moons, none of them full', () => {
  const text = shareText(7, {guesses: ['a', 'b', 'c', 'd', 'e', 'f'], status: 'lost'}, URL);
  expect(text).toBe(`Nightglow #7 X/6\n🌒🌓🌓🌔🌔🌔\n${URL}`);
});

test('the day text has one line per city and no city name', () => {
  const won2: Game = {guesses: ['a', 'b'], status: 'won'};
  const lost6: Game = {guesses: ['a', 'b', 'c', 'd', 'e', 'f'], status: 'lost'};
  const text = dayShareText(6, [won2, lost6, won2], 'https://example.test/');
  expect(text).toBe('Nightglow day 6\n2/6 🌒🌕\nX/6 🌒🌓🌓🌔🌔🌔\n2/6 🌒🌕\nhttps://example.test/');
});

test('the site address has no stray dot or query', () => {
  expect(siteUrl('./', 'https://play.example/?n=3')).toBe('https://play.example/');
  expect(siteUrl('/', 'https://play.example/some/page')).toBe('https://play.example/');
});
