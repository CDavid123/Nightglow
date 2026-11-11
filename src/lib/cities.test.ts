import {describe, expect, it} from 'vitest';
import {normalise, searchCities, type City} from './cities';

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
  it('returns nothing for an empty query', () => {
    expect(ids('   ')).toEqual([]);
  });
});
