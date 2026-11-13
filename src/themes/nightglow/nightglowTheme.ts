/**
 * The Nightglow theme: Astryx's Neutral theme with this game's colours and
 * type. The page is pure black so the city picture, whose background is also
 * black, melts into it. One typeface (Geist) and one accent colour (ice blue,
 * the cold white of LED street lamps). The game is dark only, so every colour
 * is one value used in both colour modes.
 *
 * After editing, rebuild with:
 *   npx astryx theme build src/themes/nightglow/nightglowTheme.ts
 */
import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

export const nightglowTheme = defineTheme({
  name: 'nightglow',
  extends: neutralTheme,

  typography: {
    scale: {base: 16, ratio: 1.2},
    body: {family: 'Geist', fallbacks: 'system-ui, -apple-system, sans-serif'},
    heading: {family: 'Geist', fallbacks: 'system-ui, -apple-system, sans-serif', weight: 'bold'},
  },

  radius: {base: 4, multiplier: 1.5},

  tokens: {
    // Ice: the primary button, moons, direction arrows.
    '--color-accent': '#a8d4ff',
    '--color-on-accent': '#04121f',
    '--color-accent-muted': '#a8d4ff29',
    '--color-text-accent': '#a8d4ff',
    '--color-icon-accent': '#a8d4ff',

    // Black page; coal for anything that sits on top of it.
    '--color-background-body': '#000000',
    '--color-background-surface': '#121214',
    '--color-background-card': '#121214',
    '--color-background-popover': '#19191c',
    '--color-background-muted': '#1c1c20',

    // Paper for text, ash for secondary text.
    '--color-text-primary': '#f4f4f5',
    '--color-text-secondary': '#8f8f99',
    '--color-text-disabled': '#5c5c66',
    '--color-icon-primary': '#f4f4f5',
    '--color-icon-secondary': '#8f8f99',
    '--color-icon-disabled': '#5c5c66',

    '--color-border': '#2a2a2e',
    '--color-border-emphasized': '#55555e',

    '--focus-outline-color': '#a8d4ff',
  },

  // Pill-shaped, tall controls: the game has few of them, so each one is large.
  components: {
    button: {
      base: {borderRadius: '999px'},
      'size:lg': {minHeight: '56px', paddingInline: '28px', fontWeight: '600'},
    },
    // Dialogs: rounder corners than Neutral, to sit with the pill buttons.
    dialog: {
      base: {borderRadius: '24px'},
    },
    typeahead: {
      'size:lg': {minHeight: '56px', borderRadius: '28px', fontSize: '1.0625rem'},
    },
  },
});
