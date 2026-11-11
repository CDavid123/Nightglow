import {describe, expect, it} from 'vitest';
import {bearingDegrees, compassWords, distanceKm, formatDistance} from './geo';

const paris = {lat: 48.8566, lon: 2.3522};
const london = {lat: 51.5074, lon: -0.1278};
const lyon = {lat: 45.764, lon: 4.8357};
const brussels = {lat: 50.8503, lon: 4.3517};

describe('distanceKm', () => {
  it('matches known city pairs', () => {
    expect(distanceKm(paris, london)).toBeCloseTo(344, 0);
    expect(Math.round(distanceKm(lyon, paris))).toBe(391);
  });
  it('is zero for the same point', () => {
    expect(distanceKm(paris, paris)).toBe(0);
  });
  it('takes the short way across the 180th meridian', () => {
    expect(distanceKm({lat: 0, lon: 179}, {lat: 0, lon: -179})).toBeCloseTo(222.4, 0);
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
