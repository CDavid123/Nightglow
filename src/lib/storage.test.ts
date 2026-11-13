import {describe, expect, it} from 'vitest';
import {BACKUP_KEY, STORAGE_KEY, defaultSettings, emptySave, load, save, type Saved, type Store} from './storage';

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

const sample: Saved = {
  version: 2,
  games: {3: {guesses: ['lyon'], status: 'playing'}},
  settings: {units: 'mi', reducedMotion: true, strongContrast: false},
};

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
  it('upgrades a version 1 save: games kept, settings at their defaults', () => {
    const store = fakeStore({[STORAGE_KEY]: '{"version":1,"games":{"3":{"guesses":["lyon"],"status":"playing"}}}'});
    expect(load(store)).toEqual({version: 2, games: sample.games, settings: defaultSettings()});
    expect(store.data[BACKUP_KEY]).toBeUndefined();
  });
  it('fills in a setting that an older save does not have', () => {
    const store = fakeStore({[STORAGE_KEY]: '{"version":2,"games":{},"settings":{"units":"mi"}}'});
    expect(load(store).settings).toEqual({...defaultSettings(), units: 'mi'});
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
