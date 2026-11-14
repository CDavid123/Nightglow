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
  {
    cityId: 'london',
    image: 'p/london.webp',
    map: 'p/london-map.webp',
    frameKm: 40,
    note: 'The dark ribbon winding across the picture is the River Thames, which runs through the middle of London.',
    source: 'https://en.wikipedia.org/wiki/River_Thames',
  },
  {
    cityId: 'bucharest',
    image: 'p/bucharest.webp',
    map: 'p/bucharest-map.webp',
    frameKm: 26,
    note: 'The thin circle around the city is the Centura București, its ring road. The main roads run out from the centre like spokes.',
    source: 'https://en.wikipedia.org/wiki/Centura_Bucure%C8%99ti',
  },
  {
    cityId: 'chicago',
    image: 'p/chicago.webp',
    map: 'p/chicago-map.webp',
    frameKm: 40,
    note: 'The black area on the right is Lake Michigan. The city stops at the shore, and its streets run in a strict grid.',
    source: 'https://en.wikipedia.org/wiki/Lake_Michigan',
  },
  {
    cityId: 'madrid',
    image: 'p/madrid.webp',
    map: 'p/madrid-map.webp',
    frameKm: 30,
    note: 'The large dark area at the top left is the Monte de El Pardo, a forest that covers about a quarter of the city\'s area.',
    source: 'https://en.wikipedia.org/wiki/Monte_de_El_Pardo',
  },
  {
    cityId: 'new-york',
    image: 'p/new-york.webp',
    map: 'p/new-york-map.webp',
    frameKm: 40,
    note: 'The dark band running down the middle is the Hudson River. The bright strip on its right is Manhattan.',
    source: 'https://en.wikipedia.org/wiki/Hudson_River',
  },
  {
    cityId: 'los-angeles',
    image: 'p/los-angeles.webp',
    map: 'p/los-angeles-map.webp',
    frameKm: 40,
    note: 'The dark band at the upper left is the Santa Monica Mountains, where few roads go. The black corner at the bottom left is the Pacific Ocean.',
    source: 'https://en.wikipedia.org/wiki/Santa_Monica_Mountains',
  },
  {
    cityId: 'tokyo',
    image: 'p/tokyo.webp',
    map: 'p/tokyo-map.webp',
    frameKm: 40,
    note: 'The black area at the bottom right is Tokyo Bay. The small dark patch in the bright centre is the Imperial Palace and its gardens.',
    source: 'https://en.wikipedia.org/wiki/Tokyo_Imperial_Palace',
  },
  {
    cityId: 'rome',
    image: 'p/rome.webp',
    map: 'p/rome-map.webp',
    frameKm: 30,
    note: 'The bright ring is the Grande Raccordo Anulare, a 68 km motorway that circles Rome.',
    source: 'https://en.wikipedia.org/wiki/Grande_Raccordo_Anulare',
  },
  {
    cityId: 'berlin',
    image: 'p/berlin.webp',
    map: 'p/berlin-map.webp',
    frameKm: 30,
    note: 'The dark area at the lower left is the Grunewald, a 3,000-hectare forest and the largest green area in Berlin.',
    source: 'https://en.wikipedia.org/wiki/Grunewald_(forest)',
  },
  {
    cityId: 'moscow',
    image: 'p/moscow.webp',
    map: 'p/moscow-map.webp',
    frameKm: 40,
    note: 'The roads form rings. The small one in the centre is the Garden Ring, and the large outer one is the MKAD, the 109 km Moscow Ring Road.',
    source: 'https://en.wikipedia.org/wiki/Moscow_Ring_Road',
  },
  {
    cityId: 'barcelona',
    image: 'p/barcelona.webp',
    map: 'p/barcelona-map.webp',
    frameKm: 30,
    note: 'The fine square grid near the coast is the Eixample, a district built in the 19th and early 20th centuries. The black area is the Mediterranean Sea.',
    source: 'https://en.wikipedia.org/wiki/Eixample',
  },
  {
    cityId: 'amsterdam',
    image: 'p/amsterdam.webp',
    map: 'p/amsterdam-map.webp',
    frameKm: 30,
    note: 'The bright loop is the A10, a 32 km motorway that forms a complete ring around central Amsterdam.',
    source: 'https://en.wikipedia.org/wiki/A10_motorway_(Netherlands)',
  },
  {
    cityId: 'san-francisco',
    image: 'p/san-francisco.webp',
    map: 'p/san-francisco-map.webp',
    frameKm: 30,
    note: 'The straight line across the water is the Bay Bridge, 7 km of bridges and a tunnel joining San Francisco to Oakland.',
    source: 'https://en.wikipedia.org/wiki/San_Francisco%E2%80%93Oakland_Bay_Bridge',
  },
  {
    cityId: 'istanbul',
    image: 'p/istanbul.webp',
    map: 'p/istanbul-map.webp',
    frameKm: 40,
    note: 'The dark channel through the city is the Bosporus, which joins the Black Sea to the Sea of Marmara and divides Europe from Asia.',
    source: 'https://en.wikipedia.org/wiki/Bosporus',
  },
  {cityId: 'dubai', image: 'p/dubai.webp', map: 'p/dubai-map.webp', frameKm: 30},
  {
    cityId: 'sydney',
    image: 'p/sydney.webp',
    map: 'p/sydney-map.webp',
    frameKm: 40,
    note: 'The dark water reaching into the city is Port Jackson, better known as Sydney Harbour. The Harbour Bridge crosses it from north to south.',
    source: 'https://en.wikipedia.org/wiki/Port_Jackson',
  },
  {
    cityId: 'rio-de-janeiro',
    image: 'p/rio-de-janeiro.webp',
    map: 'p/rio-de-janeiro-map.webp',
    frameKm: 40,
    note: 'The bay is Guanabara Bay. The line across it is the Rio–Niterói Bridge, 13 km long, almost 9 km of it over water.',
    source: 'https://en.wikipedia.org/wiki/Rio%E2%80%93Niter%C3%B3i_Bridge',
  },
  {
    cityId: 'las-vegas',
    image: 'p/las-vegas.webp',
    map: 'p/las-vegas-map.webp',
    frameKm: 30,
    note: 'The Strip is not in the city of Las Vegas. It lies just south of the city limits, in the towns of Paradise and Winchester.',
    source: 'https://en.wikipedia.org/wiki/Las_Vegas_Strip',
  },
  {
    cityId: 'washington',
    image: 'p/washington.webp',
    map: 'p/washington-map.webp',
    frameKm: 30,
    note: 'The dark river is the Potomac. Washington is on its north bank; the far bank is Virginia, with Alexandria to the south.',
    source: 'https://en.wikipedia.org/wiki/Potomac_River',
  },
  {
    cityId: 'cairo',
    image: 'p/cairo.webp',
    map: 'p/cairo-map.webp',
    frameKm: 40,
    note: 'The dark line through the lights is the Nile. Cairo grew where the narrow Nile Valley opens into the Nile Delta.',
    source: 'https://en.wikipedia.org/wiki/Cairo',
  },
];
