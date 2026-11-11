// The list of guessable cities and how a typed name is matched against it.

import type {Point} from './geo';

export type City = Point & {
  id: string;
  name: string;
  country: string;
  /** Other spellings that should find this city, such as the local name. */
  alternateNames?: string[];
};

/** Lower case, accents removed, punctuation removed: "São Paulo" becomes "sao paulo". */
export function normalise(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Cities matching what the player typed. Names that start with the query come
 * first, then names where a later word starts with it ("pe" finds Saint
 * Petersburg). Letters in the middle of a word do not match, so "pe" does not
 * find Budapest.
 */
export function searchCities(query: string, cities: City[], limit = 8): City[] {
  const wanted = normalise(query);
  if (!wanted) return [];
  const nameStarts: City[] = [];
  const wordStarts: City[] = [];
  for (const city of cities) {
    const names = [city.name, ...(city.alternateNames ?? [])].map(normalise);
    if (names.some(name => name.startsWith(wanted))) nameStarts.push(city);
    else if (names.some(name => name.includes(' ' + wanted))) wordStarts.push(city);
  }
  return [...nameStarts, ...wordStarts].slice(0, limit);
}
