import {describe, expect, it} from 'vitest';
import {exactCity, normalise, searchCities, type City} from './cities';

const cities: City[] = [
  {id: 'bucharest', name: 'Bucharest', country: 'Romania', lat: 44.43, lon: 26.1, alternateNames: ['București']},
  {id: 'budapest', name: 'Budapest', country: 'Hungary', lat: 47.5, lon: 19.04},
  {id: 'sao-paulo', name: 'São Paulo', country: 'Brazil', lat: -23.55, lon: -46.63},
  {id: 'saint-petersburg', name: 'Saint Petersburg', country: 'Russia', lat: 59.93, lon: 30.36},
];
const ids = (query: string) => searchCities(query, cities).map(city => city.id);

describe('normalise', () => {
  it('removes accents, case and punctuation', () => {
    expect(normalise('  São-Paulo ')).toBe('sao paulo');
    expect(normalise('București')).toBe('bucuresti');
  });
});

describe('searchCities', () => {
  it('finds a city by its English or local name, with or without accents', () => {
    expect(ids('Bucharest')).toEqual(['bucharest']);
    expect(ids('bucuresti')).toEqual(['bucharest']);
    expect(ids('București')).toEqual(['bucharest']);
    expect(ids('sao')).toEqual(['sao-paulo']);
  });
  it('matches the start of the name, then the start of a later word', () => {
    expect(ids('bu')).toEqual(['bucharest', 'budapest']);
    expect(ids('pe')).toEqual(['saint-petersburg']);
    expect(ids('s')).toEqual(['sao-paulo', 'saint-petersburg']);
    expect(ids('paulo')).toEqual(['sao-paulo']);
  });
  it('puts an exact name before names that only start with it', () => {
    const list: City[] = [
      {id: 'parisot', name: 'Parisot', country: 'France', lat: 44, lon: 2},
      {id: 'paris', name: 'Paris', country: 'France', lat: 48.86, lon: 2.35},
    ];
    expect(searchCities('paris', list).map(city => city.id)).toEqual(['paris', 'parisot']);
  });
  it('puts main names before other spellings', () => {
    const list: City[] = [
      {id: 'naples', name: 'Naples', country: 'Italy', lat: 40.85, lon: 14.27, alternateNames: ['Parthenope']},
      {id: 'paramaribo', name: 'Paramaribo', country: 'Suriname', lat: 5.87, lon: -55.17},
    ];
    expect(searchCities('par', list).map(city => city.id)).toEqual(['paramaribo', 'naples']);
  });
  it('returns nothing for an empty query', () => {
    expect(ids('   ')).toEqual([]);
  });
});

describe('exactCity', () => {
  it('finds a fully typed name, in any spelling', () => {
    expect(exactCity('bucharest', cities)?.id).toBe('bucharest');
    expect(exactCity(' BUCUREȘTI ', cities)?.id).toBe('bucharest');
  });
  it('does not accept part of a name', () => {
    expect(exactCity('buch', cities)).toBeUndefined();
    expect(exactCity('', cities)).toBeUndefined();
  });
  it('takes the first city when two share a name', () => {
    const twins: City[] = [
      {id: 'london-uk', name: 'London', country: 'United Kingdom', lat: 51.5, lon: -0.13},
      {id: 'london-ca', name: 'London', country: 'Canada', lat: 42.98, lon: -81.25},
    ];
    expect(exactCity('london', twins)?.id).toBe('london-uk');
  });
});
