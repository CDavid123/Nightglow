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

// Normalised names per city, worked out once: the world list has tens of
// thousands of cities and is searched on every key press.
const NAMES = new WeakMap<City, string[]>();
function namesOf(city: City): string[] {
  let names = NAMES.get(city);
  if (!names) {
    names = [city.name, ...(city.alternateNames ?? [])].map(normalise);
    NAMES.set(city, names);
  }
  return names;
}

/**
 * Cities matching what the player typed, best first:
 *   1. a name that is exactly the query
 *   2. a main name that starts with it
 *   3. another spelling that starts with it ("bucu" finds Bucharest through București)
 *   4. a name where a later word starts with it ("pe" finds Saint Petersburg)
 * Letters in the middle of a word do not match, so "pe" does not find
 * Budapest. Within each group the list's own order is kept.
 */
export function searchCities(query: string, cities: City[], limit = 8): City[] {
  const wanted = normalise(query);
  if (!wanted) return [];
  const exact: City[] = [];
  const nameStarts: City[] = [];
  const otherStarts: City[] = [];
  const wordStarts: City[] = [];
  for (const city of cities) {
    const names = namesOf(city);
    if (names.includes(wanted)) exact.push(city);
    else if (names[0]!.startsWith(wanted)) nameStarts.push(city);
    else if (names.some(name => name.startsWith(wanted))) otherStarts.push(city);
    else if (names.some(name => name.includes(' ' + wanted))) wordStarts.push(city);
  }
  return [...exact, ...nameStarts, ...otherStarts, ...wordStarts].slice(0, limit);
}

/**
 * The city a fully typed name means, or undefined if no city has that name.
 * When several do, the first in the list wins; the list is ordered with the
 * best-known cities first.
 */
export function exactCity(query: string, cities: City[]): City | undefined {
  const wanted = normalise(query);
  if (!wanted) return undefined;
  return cities.find(city => namesOf(city).includes(wanted));
}
