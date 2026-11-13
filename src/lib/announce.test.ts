import {expect, test} from 'vitest';
import {announceGuess} from './announce';

const paris = {id: 'paris', name: 'Paris', country: 'France', lat: 48.8566, lon: 2.3522};
const lyon = {id: 'lyon', name: 'Lyon', country: 'France', lat: 45.764, lon: 4.8357};

test('a wrong guess says how far and which way', () => {
  expect(announceGuess({guesses: ['lyon'], status: 'playing'}, lyon, paris, 'km')).toMatch(/^Lyon is 39\d km away\. The answer is to the north-west\.$/);
});

test('a win names the city', () => {
  expect(announceGuess({guesses: ['paris'], status: 'won'}, paris, paris, 'km')).toBe('Correct. The city is Paris, France.');
});

test('the last wrong guess also gives the answer', () => {
  expect(announceGuess({guesses: ['a', 'b', 'c', 'd', 'e', 'lyon'], status: 'lost'}, lyon, paris, 'km')).toMatch(/Out of guesses\. The city was Paris, France\.$/);
});
