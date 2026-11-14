// Distance and direction between two points on Earth.
// Pure maths with no browser calls, so it is easy to test.

export type Point = {lat: number; lon: number};

const EARTH_RADIUS_KM = 6371;
const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

const KM_PER_DEGREE = (2 * Math.PI * EARTH_RADIUS_KM) / 360;

/**
 * Distance in km along the same straight line on a flat world map that the
 * arrow follows (see bearingDegrees), so "19,000 km to the east" describes one
 * trip. A degree of longitude is shorter away from the equator, so it is scaled
 * by the cosine of the average latitude. Between nearby cities this matches the
 * real distance; between far ones it is longer than the shortest flight.
 */
export function distanceKm(from: Point, to: Point): number {
  const north = (to.lat - from.lat) * KM_PER_DEGREE;
  const east = (to.lon - from.lon) * KM_PER_DEGREE * Math.cos(toRadians((from.lat + to.lat) / 2));
  return Math.hypot(north, east);
}

/**
 * Direction from `from` to `to` as seen on a flat world map: 0 is up (north),
 * 90 is right (east). Players picture a world map, not a globe, so this is not
 * the shortest route: from Rio de Janeiro, Sydney is to the east, not the south.
 * The map is cut at 180° longitude, so the arrow never points across that edge.
 */
export function bearingDegrees(from: Point, to: Point): number {
  const right = to.lon - from.lon;
  const up = to.lat - from.lat;
  return ((Math.atan2(right, up) * 180) / Math.PI + 360) % 360;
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
