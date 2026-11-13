// The puzzles, in the order they run. The schedule wraps around when the
// list runs out; the real schedule comes from the pipeline later.

export type Puzzle = {
  /** Id of the answer in the city list. */
  cityId: string;
  /** Image file in public/p/, rendered by pipeline/render.py. */
  image: string;
  /** Width of the whole image on the ground, in km. */
  frameKm: number;
  /** One line shown after the game about what the lights show. Optional. */
  note?: string;
  /** Web page that backs up the note. A note is shown with its source. */
  source?: string;
  /** Labelled map of the same frame, in public/p/, drawn by pipeline/map.py. Optional. */
  map?: string;
};

export const PUZZLES: Puzzle[] = [
  {
    cityId: 'paris',
    image: 'p/paris.webp',
    map: 'p/paris-map.webp',
    frameKm: 30,
    note: 'The dark ribbon through the centre is the Seine. The bright ring around the city is the Boulevard Périphérique.',
    source: 'https://en.wikipedia.org/wiki/Boulevard_P%C3%A9riph%C3%A9rique',
  },
  {cityId: 'london', image: 'p/london.webp', map: 'p/london-map.webp', frameKm: 40},
  {cityId: 'bucharest', image: 'p/bucharest.webp', map: 'p/bucharest-map.webp', frameKm: 26},
  {cityId: 'chicago', image: 'p/chicago.webp', map: 'p/chicago-map.webp', frameKm: 40},
  {cityId: 'madrid', image: 'p/madrid.webp', map: 'p/madrid-map.webp', frameKm: 30},
  {cityId: 'new-york', image: 'p/new-york.webp', map: 'p/new-york-map.webp', frameKm: 40},
  {cityId: 'los-angeles', image: 'p/los-angeles.webp', map: 'p/los-angeles-map.webp', frameKm: 30},
  {cityId: 'tokyo', image: 'p/tokyo.webp', map: 'p/tokyo-map.webp', frameKm: 40},
  {cityId: 'rome', image: 'p/rome.webp', map: 'p/rome-map.webp', frameKm: 30},
  {cityId: 'berlin', image: 'p/berlin.webp', map: 'p/berlin-map.webp', frameKm: 30},
  {cityId: 'moscow', image: 'p/moscow.webp', map: 'p/moscow-map.webp', frameKm: 40},
  {cityId: 'barcelona', image: 'p/barcelona.webp', map: 'p/barcelona-map.webp', frameKm: 30},
  {cityId: 'amsterdam', image: 'p/amsterdam.webp', map: 'p/amsterdam-map.webp', frameKm: 30},
];
