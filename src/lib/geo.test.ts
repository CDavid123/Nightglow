import {describe, expect, it} from 'vitest';
import {bearingDegrees, compassWords, distanceKm, formatDistance} from './geo';

const paris = {lat: 48.8566, lon: 2.3522};
const london = {lat: 51.5074, lon: -0.1278};
const lyon = {lat: 45.764, lon: 4.8357};
const brussels = {lat: 50.8503, lon: 4.3517};

describe('distanceKm', () => {
  it('matches known city pairs', () => {
    expect(distanceKm(paris, london)).toBeCloseTo(344, 0);
    // Real distance 391 km; the map line is within 1 km of it for cities this close.
    expect(Math.abs(distanceKm(lyon, paris) - 391)).toBeLessThan(1.5);
  });
  it('is zero for the same point', () => {
    expect(distanceKm(paris, paris)).toBe(0);
  });
  it('follows the flat world map, like the arrow', () => {
    // From Rio de Janeiro east to Sydney: about 19,000 km, not the 13,500 km shortest flight.
    const km = distanceKm({lat: -22.9064, lon: -43.1822}, {lat: -33.8678, lon: 151.2073});
    expect(km).toBeGreaterThan(18900);
    expect(km).toBeLessThan(19200);
    // The map is cut at 180°, so two points either side of it are a whole map width apart.
    expect(distanceKm({lat: 0, lon: 179}, {lat: 0, lon: -179})).toBeCloseTo(358 * 111.19, -2);
  });
});

describe('bearingDegrees and compassWords', () => {
  it('points along the four main directions', () => {
    const origin = {lat: 0, lon: 0};
    expect(compassWords(bearingDegrees(origin, {lat: 10, lon: 0}))).toBe('north');
    expect(compassWords(bearingDegrees(origin, {lat: 0, lon: 10}))).toBe('east');
    expect(compassWords(bearingDegrees(origin, {lat: -10, lon: 0}))).toBe('south');
    expect(compassWords(bearingDegrees(origin, {lat: 0, lon: -10}))).toBe('west');
  });
  it('gives the direction from a guess to the answer', () => {
    expect(compassWords(bearingDegrees(brussels, paris))).toBe('south-west');
    expect(compassWords(bearingDegrees(london, paris))).toBe('south-east');
  });
  it('follows a flat world map, not the shortest route on the globe', () => {
    const rio = {lat: -22.9064, lon: -43.1822};
    const sydney = {lat: -33.8678, lon: 151.2073};
    const tokyo = {lat: 35.6895, lon: 139.6917};
    const losAngeles = {lat: 34.0522, lon: -118.2437};
    expect(compassWords(bearingDegrees(rio, sydney))).toBe('east');
    expect(compassWords(bearingDegrees(tokyo, losAngeles))).toBe('west');
  });
  it('wraps 359 degrees back to north', () => {
    expect(compassWords(359)).toBe('north');
  });
});

describe('formatDistance', () => {
  it('rounds and adds a thousands separator', () => {
    expect(formatDistance(1053.4)).toBe('1,053 km');
  });
  it('converts to miles', () => {
    expect(formatDistance(1609.344, 'mi')).toBe('1,000 mi');
  });
});
