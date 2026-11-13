// Saved progress, kept in the browser's localStorage under one key.
// The value carries a version number so later releases can upgrade old saves
// instead of losing a player's games.

import type {Game} from './game';

export const STORAGE_KEY = 'nightglow';
export const BACKUP_KEY = 'nightglow-unreadable';

export type Settings = {
  units: 'km' | 'mi';
  /** Turn off glides, shimmer and the pointer shift, whatever the device says. */
  reducedMotion: boolean;
  /** Draw the lights in white only, with stronger steps between bright and dim. */
  strongContrast: boolean;
};

export const defaultSettings = (): Settings => ({units: 'km', reducedMotion: false, strongContrast: false});

export type Saved = {
  version: 2;
  /** One entry per puzzle number the player has started. */
  games: Record<number, Game>;
  settings: Settings;
};

/** The part of localStorage this module needs. Tests pass a fake one. */
export type Store = Pick<Storage, 'getItem' | 'setItem'>;

export const emptySave = (): Saved => ({version: 2, games: {}, settings: defaultSettings()});

/**
 * Turn a parsed value into the current save, or undefined if it is not one.
 * Version 1 had no settings; its games are kept and the settings start at
 * their defaults. Settings missing from a version 2 save are filled in too.
 */
function upgrade(value: unknown): Saved | undefined {
  if (typeof value !== 'object' || value === null) return undefined;
  const candidate = value as {version?: unknown; games?: unknown; settings?: unknown};
  if (candidate.version !== 1 && candidate.version !== 2) return undefined;
  if (typeof candidate.games !== 'object' || candidate.games === null) return undefined;
  const settings = typeof candidate.settings === 'object' && candidate.settings !== null ? candidate.settings : {};
  return {version: 2, games: candidate.games as Saved['games'], settings: {...defaultSettings(), ...settings}};
}

/**
 * Read the save. Storage can be missing or blocked (private browsing), and the
 * value can be damaged; in both cases the game starts fresh. A damaged value is
 * copied to a backup key first so it is not silently destroyed.
 */
export function load(store: Store | undefined): Saved {
  if (!store) return emptySave();
  try {
    const raw = store.getItem(STORAGE_KEY);
    if (raw === null) return emptySave();
    try {
      const saved = upgrade(JSON.parse(raw));
      if (saved) return saved;
    } catch {
      // Not JSON: fall through to the backup below.
    }
    store.setItem(BACKUP_KEY, raw);
    return emptySave();
  } catch {
    return emptySave();
  }
}

/** Write the save. Returns false when the browser refuses, so the UI can say so. */
export function save(store: Store | undefined, saved: Saved): boolean {
  if (!store) return false;
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(saved));
    return true;
  } catch {
    return false;
  }
}

/** The browser's localStorage, or undefined where it is unavailable. */
export function browserStore(): Store | undefined {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
}
