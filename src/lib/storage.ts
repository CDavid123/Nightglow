// Saved progress, kept in the browser's localStorage under one key.
// The value carries a version number so later releases can upgrade old saves
// instead of losing a player's games.

import type {Game} from './game';

export const STORAGE_KEY = 'nightglow';
export const BACKUP_KEY = 'nightglow-unreadable';

export type Saved = {
  version: 1;
  /** One entry per puzzle number the player has started. */
  games: Record<number, Game>;
};

/** The part of localStorage this module needs. Tests pass a fake one. */
export type Store = Pick<Storage, 'getItem' | 'setItem'>;

export const emptySave = (): Saved => ({version: 1, games: {}});

function isSaved(value: unknown): value is Saved {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as {version?: unknown; games?: unknown};
  return candidate.version === 1 && typeof candidate.games === 'object' && candidate.games !== null;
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
      const value: unknown = JSON.parse(raw);
      if (isSaved(value)) return value;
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
