// How wide a word is in the game's giant capitals, so the stylesheet can pick
// the largest letter size that still fits the window.

const NARROW = new Set([...'I1 .,\'-']);
const WIDE = new Set([...'MW']);

/**
 * Width of `text` set in capitals, in units of the letter size (a result of 6
 * means the word is six times as wide as its letters are tall). The three
 * widths were measured from Geist at weight 900 and rounded up a little, so
 * the estimate errs on the side of a word that is slightly too small.
 */
export function displayUnits(text: string): number {
  let units = 0;
  for (const letter of text.toUpperCase()) {
    units += NARROW.has(letter) ? 0.33 : WIDE.has(letter) ? 0.98 : 0.7;
  }
  return units;
}
