import {expect, test} from 'vitest';
import {shareText} from './share';

const URL = 'https://example.test';

test('a win shows the score and ends on a full moon', () => {
  const text = shareText(142, {guesses: ['a', 'b', 'c'], status: 'won'}, URL);
  expect(text).toBe(`Nightglow #142 3/6\n🌒🌓🌕\n${URL}`);
});

test('a loss shows X and six moons, none of them full', () => {
  const text = shareText(7, {guesses: ['a', 'b', 'c', 'd', 'e', 'f'], status: 'lost'}, URL);
  expect(text).toBe(`Nightglow #7 X/6\n🌒🌓🌓🌔🌔🌔\n${URL}`);
});
