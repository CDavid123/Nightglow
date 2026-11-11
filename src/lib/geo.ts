// Distance and direction between two points on Earth.
// Pure maths with no browser calls, so it is easy to test.

export type Point = {lat: number; lon: number};

const EARTH_RADIUS_KM = 6371;
const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

/** Great-circle distance in km (haversine formula). */
export function distanceKm(from: Point, to: Point): number {
  const dLat = toRadians(to.lat - from.lat);
  const dLon = toRadians(to.lon - from.lon);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(from.lat)) * Math.cos(toRadians(to.lat)) * Math.sin(dLon / 2) ** 2;
  return EARTH_RADIUS_KM * 2 * Math.asin(Math.sqrt(a));
}

/** Compass bearing to travel from `from` towards `to`: 0 is north, 90 is east. */
export function bearingDegrees(from: Point, to: Point): number {
  const dLon = toRadians(to.lon - from.lon);
  const y = Math.sin(dLon) * Math.cos(toRadians(to.lat));
  const x =
    Math.cos(toRadians(from.lat)) * Math.sin(toRadians(to.lat)) -
    Math.sin(toRadians(from.lat)) * Math.cos(toRadians(to.lat)) * Math.cos(dLon);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

const COMPASS = [
  'north', 'north-east', 'east', 'south-east',
  'south', 'south-west', 'west', 'north-west',
] as const;

/** The nearest of the eight compass directions, in words. Hints never rely on the arrow alone. */
export function compassWords(bearing: number): (typeof COMPASS)[number] {
  return COMPASS[Math.round(bearing / 45) % 8]!;
}

const KM_PER_MILE = 1.609344;

/** "1,053 km" or "654 mi". */
export function formatDistance(km: number, units: 'km' | 'mi' = 'km'): string {
  const value = units === 'km' ? km : km / KM_PER_MILE;
  return `${Math.round(value).toLocaleString('en')} ${units}`;
}
