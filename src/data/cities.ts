// Cities a player can guess. The hand-written list below holds the puzzle
// answers and is part of the page. The world list (about 34,000 cities from
// GeoNames, built by pipeline/cities.py) is a separate file loaded afterwards.

import type {City} from '../lib/cities';

const city = (
  id: string, name: string, country: string, lat: number, lon: number, alternateNames?: string[],
): City => ({id, name, country, lat, lon, ...(alternateNames ? {alternateNames} : {})});

export const CITIES: City[] = [
  city('abu-dhabi', 'Abu Dhabi', 'United Arab Emirates', 24.4512, 54.3970),
  city('amsterdam', 'Amsterdam', 'Netherlands', 52.3676, 4.9041),
  city('antwerp', 'Antwerp', 'Belgium', 51.2205, 4.4003),
  city('athens', 'Athens', 'Greece', 37.9838, 23.7275, ['Athina']),
  city('baghdad', 'Baghdad', 'Iraq', 33.3406, 44.4009),
  city('bangkok', 'Bangkok', 'Thailand', 13.7563, 100.5018, ['Krung Thep']),
  city('barcelona', 'Barcelona', 'Spain', 41.3874, 2.1686),
  city('beijing', 'Beijing', 'China', 39.9042, 116.4074, ['Peking']),
  city('belgrade', 'Belgrade', 'Serbia', 44.8040, 20.4651),
  city('bengaluru', 'Bengaluru', 'India', 12.9719, 77.5937),
  city('berlin', 'Berlin', 'Germany', 52.52, 13.405),
  city('birmingham', 'Birmingham', 'United Kingdom', 52.4814, -1.8998),
  city('bogota', 'Bogotá', 'Colombia', 4.711, -74.0721),
  city('boston', 'Boston', 'United States', 42.3584, -71.0598),
  city('brussels', 'Brussels', 'Belgium', 50.8503, 4.3517, ['Bruxelles', 'Brussel']),
  city('bucharest', 'Bucharest', 'Romania', 44.4268, 26.1025, ['București']),
  city('budapest', 'Budapest', 'Hungary', 47.4979, 19.0402),
  city('buenos-aires', 'Buenos Aires', 'Argentina', -34.6037, -58.3816),
  city('cairo', 'Cairo', 'Egypt', 30.0444, 31.2357, ['Al Qahirah']),
  city('cape-town', 'Cape Town', 'South Africa', -33.9249, 18.4241),
  city('chennai', 'Chennai', 'India', 13.0878, 80.2785),
  city('chicago', 'Chicago', 'United States', 41.8781, -87.6298),
  city('chongqing', 'Chongqing', 'China', 29.5603, 106.5577),
  city('cologne', 'Cologne', 'Germany', 50.9333, 6.9500),
  city('copenhagen', 'Copenhagen', 'Denmark', 55.6761, 12.5683, ['København']),
  city('delhi', 'Delhi', 'India', 28.6139, 77.209, ['New Delhi']),
  city('dhaka', 'Dhaka', 'Bangladesh', 23.7104, 90.4074),
  city('doha', 'Doha', 'Qatar', 25.2855, 51.5310),
  city('dubai', 'Dubai', 'United Arab Emirates', 25.2048, 55.2708),
  city('dublin', 'Dublin', 'Ireland', 53.3498, -6.2603),
  city('edinburgh', 'Edinburgh', 'United Kingdom', 55.9521, -3.1965),
  city('florence', 'Florence', 'Italy', 43.7792, 11.2463),
  city('frankfurt', 'Frankfurt', 'Germany', 50.1155, 8.6842),
  city('geneva', 'Geneva', 'Switzerland', 46.2022, 6.1457),
  city('glasgow', 'Glasgow', 'United Kingdom', 55.8651, -4.2576),
  city('guangzhou', 'Guangzhou', 'China', 23.1167, 113.2500),
  city('hamburg', 'Hamburg', 'Germany', 53.5511, 9.9937),
  city('hanoi', 'Hanoi', 'Vietnam', 21.0245, 105.8412),
  city('helsinki', 'Helsinki', 'Finland', 60.1699, 24.9384),
  city('ho-chi-minh-city', 'Ho Chi Minh City', 'Vietnam', 10.8230, 106.6296),
  city('hong-kong', 'Hong Kong', 'China', 22.3193, 114.1694),
  city('houston', 'Houston', 'United States', 29.7604, -95.3698),
  city('hyderabad', 'Hyderabad', 'India', 17.3840, 78.4564),
  city('istanbul', 'Istanbul', 'Turkey', 41.0082, 28.9784, ['İstanbul']),
  city('jakarta', 'Jakarta', 'Indonesia', -6.2088, 106.8456),
  city('johannesburg', 'Johannesburg', 'South Africa', -26.2041, 28.0473),
  city('karachi', 'Karachi', 'Pakistan', 24.8608, 67.0104),
  city('kolkata', 'Kolkata', 'India', 22.5626, 88.3630),
  city('krakow', 'Kraków', 'Poland', 50.0614, 19.9366),
  city('kuala-lumpur', 'Kuala Lumpur', 'Malaysia', 3.1412, 101.6865),
  city('kyiv', 'Kyiv', 'Ukraine', 50.4501, 30.5234, ['Kiev']),
  city('kyoto', 'Kyoto', 'Japan', 35.0211, 135.7538),
  city('lagos', 'Lagos', 'Nigeria', 6.5244, 3.3792),
  city('lahore', 'Lahore', 'Pakistan', 31.5580, 74.3507),
  city('las-vegas', 'Las Vegas', 'United States', 36.1750, -115.1372),
  city('lima', 'Lima', 'Peru', -12.0464, -77.0428),
  city('lisbon', 'Lisbon', 'Portugal', 38.7223, -9.1393, ['Lisboa']),
  city('london', 'London', 'United Kingdom', 51.5074, -0.1278),
  city('los-angeles', 'Los Angeles', 'United States', 34.0522, -118.2437),
  city('lyon', 'Lyon', 'France', 45.764, 4.8357),
  city('madrid', 'Madrid', 'Spain', 40.4168, -3.7038),
  city('manchester', 'Manchester', 'United Kingdom', 53.4808, -2.2426),
  city('manila', 'Manila', 'Philippines', 14.6042, 120.9822),
  city('marseille', 'Marseille', 'France', 43.2965, 5.3698),
  city('melbourne', 'Melbourne', 'Australia', -37.8136, 144.9631),
  city('mexico-city', 'Mexico City', 'Mexico', 19.4326, -99.1332, ['Ciudad de México']),
  city('miami', 'Miami', 'United States', 25.7617, -80.1918),
  city('milan', 'Milan', 'Italy', 45.4642, 9.19, ['Milano']),
  city('minsk', 'Minsk', 'Belarus', 53.9002, 27.5665),
  city('montreal', 'Montreal', 'Canada', 45.5088, -73.5878),
  city('moscow', 'Moscow', 'Russia', 55.7558, 37.6173, ['Moskva']),
  city('mumbai', 'Mumbai', 'India', 19.076, 72.8777, ['Bombay']),
  city('munich', 'Munich', 'Germany', 48.1351, 11.582, ['München']),
  city('nairobi', 'Nairobi', 'Kenya', -1.2921, 36.8219),
  city('naples', 'Naples', 'Italy', 40.8522, 14.2681),
  city('new-york', 'New York', 'United States', 40.7128, -74.006),
  city('osaka', 'Osaka', 'Japan', 34.6937, 135.5023),
  city('oslo', 'Oslo', 'Norway', 59.9139, 10.7522),
  city('paris', 'Paris', 'France', 48.8566, 2.3522),
  city('philadelphia', 'Philadelphia', 'United States', 39.9524, -75.1636),
  city('porto', 'Porto', 'Portugal', 41.1485, -8.6110),
  city('prague', 'Prague', 'Czechia', 50.0755, 14.4378, ['Praha']),
  city('riga', 'Riga', 'Latvia', 56.9460, 24.1059),
  city('rio-de-janeiro', 'Rio de Janeiro', 'Brazil', -22.9068, -43.1729),
  city('riyadh', 'Riyadh', 'Saudi Arabia', 24.6877, 46.7219),
  city('rome', 'Rome', 'Italy', 41.9028, 12.4964, ['Roma']),
  city('rotterdam', 'Rotterdam', 'The Netherlands', 51.9225, 4.4792),
  city('saint-petersburg', 'Saint Petersburg', 'Russia', 59.9311, 30.3609, ['St Petersburg']),
  city('san-francisco', 'San Francisco', 'United States', 37.7749, -122.4194),
  city('santiago', 'Santiago', 'Chile', -33.4489, -70.6693),
  city('sao-paulo', 'São Paulo', 'Brazil', -23.5505, -46.6333),
  city('seattle', 'Seattle', 'United States', 47.6062, -122.3320),
  city('seoul', 'Seoul', 'South Korea', 37.5665, 126.978),
  city('seville', 'Seville', 'Spain', 37.3828, -5.9732),
  city('shanghai', 'Shanghai', 'China', 31.2304, 121.4737),
  city('shenzhen', 'Shenzhen', 'China', 22.5455, 114.0683),
  city('singapore', 'Singapore', 'Singapore', 1.3521, 103.8198),
  city('sofia', 'Sofia', 'Bulgaria', 42.6977, 23.3219),
  city('stockholm', 'Stockholm', 'Sweden', 59.3293, 18.0686),
  city('sydney', 'Sydney', 'Australia', -33.8688, 151.2093),
  city('taipei', 'Taipei', 'Taiwan', 25.0531, 121.5264),
  city('tallinn', 'Tallinn', 'Estonia', 59.4370, 24.7535),
  city('tbilisi', 'Tbilisi', 'Georgia', 41.6914, 44.8341),
  city('tehran', 'Tehran', 'Iran', 35.6944, 51.4215),
  city('tel-aviv', 'Tel Aviv', 'Israel', 32.0809, 34.7806),
  city('thessaloniki', 'Thessaloniki', 'Greece', 40.6407, 22.9349),
  city('tokyo', 'Tokyo', 'Japan', 35.6762, 139.6503),
  city('toronto', 'Toronto', 'Canada', 43.6532, -79.3832),
  city('turin', 'Turin', 'Italy', 45.0705, 7.6868),
  city('valencia', 'Valencia', 'Spain', 39.4739, -0.3797),
  city('vancouver', 'Vancouver', 'Canada', 49.2497, -123.1193),
  city('venice', 'Venice', 'Italy', 45.4371, 12.3326),
  city('vienna', 'Vienna', 'Austria', 48.2082, 16.3738, ['Wien']),
  city('vilnius', 'Vilnius', 'Lithuania', 54.6892, 25.2798),
  city('warsaw', 'Warsaw', 'Poland', 52.2297, 21.0122, ['Warszawa']),
  city('washington', 'Washington', 'United States', 38.9072, -77.0369, ['Washington DC']),
  city('zagreb', 'Zagreb', 'Croatia', 45.8144, 15.9780),
  city('zurich', 'Zurich', 'Switzerland', 47.3769, 8.5417, ['Zürich']),
];

type WorldFile = {
  countries: string[];
  /** GeoNames id, name, index into countries, latitude, longitude, other names. */
  cities: [number, string, number, number, number, string[]?][];
};

/** Download the world list. Rejects if the file cannot be fetched. */
export async function loadWorldCities(url: string): Promise<City[]> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`City list: HTTP ${response.status}`);
  const file = (await response.json()) as WorldFile;
  return file.cities.map(([id, name, country, lat, lon, alternateNames]) => ({
    id: `g${id}`,
    name,
    country: file.countries[country] ?? '',
    lat,
    lon,
    ...(alternateNames ? {alternateNames} : {}),
  }));
}

const BY_ID = new Map(CITIES.map(entry => [entry.id, entry]));

export function cityById(id: string): City {
  const found = BY_ID.get(id);
  if (!found) throw new Error(`Unknown city id: ${id}`);
  return found;
}
