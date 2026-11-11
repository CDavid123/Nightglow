import {describe, expect, it} from 'vitest';
import {BACKUP_KEY, STORAGE_KEY, emptySave, load, save, type Saved, type Store} from './storage';

function fakeStore(initial: Record<string, string> = {}): Store & {data: Record<string, string>} {
  const data = {...initial};
  return {
    data,
    getItem: key => data[key] ?? null,
    setItem: (key, value) => {
      data[key] = value;
    },
  };
}

const sample: Saved = {version: 1, games: {3: {guesses: ['lyon'], status: 'playing'}}};

describe('load and save', () => {
  it('starts empty', () => {
    expect(load(fakeStore())).toEqual(emptySave());
  });
  it('reads back what was saved', () => {
    const store = fakeStore();
    expect(save(store, sample)).toBe(true);
    expect(load(store)).toEqual(sample);
  });
  it('keeps a damaged value as a backup and starts fresh', () => {
    const store = fakeStore({[STORAGE_KEY]: '{not json'});
    expect(load(store)).toEqual(emptySave());
    expect(store.data[BACKUP_KEY]).toBe('{not json');
  });
  it('treats an unknown version as damaged', () => {
    const store = fakeStore({[STORAGE_KEY]: '{"version":99,"games":{}}'});
    expect(load(store)).toEqual(emptySave());
    expect(store.data[BACKUP_KEY]).toContain('99');
  });
  it('works without storage', () => {
    expect(load(undefined)).toEqual(emptySave());
    expect(save(undefined, sample)).toBe(false);
  });
  it('survives a store that throws', () => {
    const broken: Store = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('blocked');
      },
    };
    expect(load(broken)).toEqual(emptySave());
    expect(save(broken, sample)).toBe(false);
  });
});
