/**
 * The Nightglow theme: Astryx's Neutral theme with the colours and type of the
 * approved prototype. The game is dark only, so every colour is one value used
 * in both colour modes.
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
    body: {family: 'Figtree', fallbacks: 'system-ui, -apple-system, sans-serif'},
    // Bricolage Grotesque is the display face: the wordmark, headlines and city names.
    heading: {
      family: 'Bricolage Grotesque',
      fallbacks: 'Figtree, system-ui, sans-serif',
      weight: 'semibold',
    },
  },

  radius: {base: 4, multiplier: 1.5},

  tokens: {
    // Honey light: the primary button, moons and direction arrows.
    '--color-accent': '#e6b46c',
    '--color-on-accent': '#1b1306',
    '--color-accent-muted': '#e6b46c29',
    '--color-text-accent': '#e6b46c',
    '--color-icon-accent': '#e6b46c',

    // Night: the page behind the city, and the panels that float over it.
    '--color-background-body': '#070b15',
    '--color-background-surface': '#0d1321',
    '--color-background-card': '#0d1321',
    '--color-background-popover': '#121a2c',
    '--color-background-muted': '#161e31',

    '--color-text-primary': '#ece7dc',
    '--color-text-secondary': '#93a0b8',
    '--color-text-disabled': '#5b6680',
    '--color-icon-primary': '#ece7dc',
    '--color-icon-secondary': '#93a0b8',
    '--color-icon-disabled': '#5b6680',

    '--color-border': '#ffffff17',
    '--color-border-emphasized': '#5d6a85',

    // Airglow green marks keyboard focus.
    '--focus-outline-color': '#6fd3b0',
  },

  // Colours only this game uses: the airglow band and the unlit moons.
  localTokens: {
    '--nightglow-airglow': '#6fd3b0',
    '--nightglow-moon-dark': '#242d43',
    '--nightglow-glass': '#0d132194',
  },

  // Bigger, rounder controls than Neutral: the game has few of them, so each one is large.
  components: {
    button: {
      base: {borderRadius: '14px'},
      'size:lg': {minHeight: '56px', paddingInline: '24px'},
    },
    card: {
      base: {borderRadius: '14px'},
    },
    // The city picker is as tall as the Guess button beside it.
    typeahead: {
      'size:lg': {minHeight: '56px', borderRadius: '14px', fontSize: '1.0625rem'},
    },
  },
});
