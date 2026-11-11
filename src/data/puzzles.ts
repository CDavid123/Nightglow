// The puzzles, in the order they run. With five puzzles the schedule wraps
// around every five days; the real schedule comes from the pipeline later.

export type Puzzle = {
  /** Id of the answer in the city list. */
  cityId: string;
  /** Image file in public/p/, rendered by pipeline/render.py. */
  image: string;
  /** Width of the whole image on the ground, in km. */
  frameKm: number;
  /** One line shown after the game about what the lights show. Optional. */
  note?: string;
};

export const PUZZLES: Puzzle[] = [
  {
    cityId: 'paris',
    image: 'p/paris.webp',
    frameKm: 30,
    note: 'The dark ribbon through the centre is the Seine. The bright ring around the city is the Boulevard Périphérique.',
  },
  {cityId: 'london', image: 'p/london.webp', frameKm: 40},
  {cityId: 'bucharest', image: 'p/bucharest.webp', frameKm: 26},
  {cityId: 'chicago', image: 'p/chicago.webp', frameKm: 40},
  {cityId: 'madrid', image: 'p/madrid.webp', frameKm: 30},
];
