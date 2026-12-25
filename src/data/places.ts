// Places I've been in Europe, one entry per trip, stops in the order we went.
// Only places and seasons go here: never hotels, flights or exact dates.
//
// Add a city:  add it to `places` (name, country, lat, lon), then put its id in a trip's `stops`.
// Add a trip:  copy a block in `trips`, give it a new id, season label and color.
// Upcoming:    put a stop's id in `upcoming` until you've actually been. Delete it once you have.
// Photos (next step): add `photo: './file.jpg'` to a place once photos are ready.

export type Place = { name: string; country: string; lat: number; lon: number; note?: string };

export const places: Record<string, Place> = {
  // Italy
  rome: { name: 'Rome', country: 'Italy', lat: 41.9028, lon: 12.4964 },
  tivoli: { name: 'Tivoli', country: 'Italy', lat: 41.9631, lon: 12.798 },
  naples: { name: 'Naples', country: 'Italy', lat: 40.8518, lon: 14.2681 },
  pompeii: { name: 'Pompeii', country: 'Italy', lat: 40.7462, lon: 14.4989 },
  sorrento: { name: 'Sorrento', country: 'Italy', lat: 40.6263, lon: 14.3758 },
  amalfi: { name: 'Amalfi Coast', country: 'Italy', lat: 40.634, lon: 14.6027 },
  ravello: { name: 'Ravello', country: 'Italy', lat: 40.6492, lon: 14.6118 },
  capri: { name: 'Capri', country: 'Italy', lat: 40.5507, lon: 14.2429 },
  florence: { name: 'Florence', country: 'Italy', lat: 43.7696, lon: 11.2558 },
  milan: { name: 'Milan', country: 'Italy', lat: 45.4642, lon: 9.19 },
  // Switzerland
  iseltwald: { name: 'Iseltwald', country: 'Switzerland', lat: 46.7106, lon: 7.9636 },
  blausee: { name: 'Blausee', country: 'Switzerland', lat: 46.5329, lon: 7.6655 },
  interlaken: { name: 'Interlaken', country: 'Switzerland', lat: 46.6863, lon: 7.8632 },
  grindelwald: { name: 'Grindelwald', country: 'Switzerland', lat: 46.6242, lon: 8.0414 },
  jungfraujoch: { name: 'Jungfraujoch', country: 'Switzerland', lat: 46.5475, lon: 7.9853 },
  zurich: { name: 'Zurich', country: 'Switzerland', lat: 47.3769, lon: 8.5417 },
  aletsch: { name: 'Aletsch Glacier', country: 'Switzerland', lat: 46.3815, lon: 8.0262 },
  gstaad: { name: 'Gstaad', country: 'Switzerland', lat: 46.475, lon: 7.2866 },
  montreux: { name: 'Montreux', country: 'Switzerland', lat: 46.4312, lon: 6.9107 },
  geneva: { name: 'Geneva', country: 'Switzerland', lat: 46.2044, lon: 6.1432 },
  // France
  paris: { name: 'Paris', country: 'France', lat: 48.8566, lon: 2.3522 },
  msm: { name: 'Mont-Saint-Michel', country: 'France', lat: 48.6361, lon: -1.5115 },
  rouen: { name: 'Rouen', country: 'France', lat: 49.4432, lon: 1.0999 },
  deauville: { name: 'Deauville', country: 'France', lat: 49.36, lon: 0.0744 },
  trouville: { name: 'Trouville-sur-Mer', country: 'France', lat: 49.3653, lon: 0.082 },
  strasbourg: { name: 'Strasbourg', country: 'France', lat: 48.5734, lon: 7.7521 },
  nice: { name: 'Nice', country: 'France', lat: 43.7102, lon: 7.262 },
  menton: { name: 'Menton', country: 'France', lat: 43.7747, lon: 7.4975 },
  eze: { name: 'Èze', country: 'France', lat: 43.7276, lon: 7.3614 },
  cannes: { name: 'Cannes', country: 'France', lat: 43.5528, lon: 7.0174 },
  portgrimaud: { name: 'Port Grimaud', country: 'France', lat: 43.2737, lon: 6.5793 },
  sttropez: { name: 'Saint-Tropez', country: 'France', lat: 43.2727, lon: 6.6406 },
  // Monaco
  monaco: { name: 'Monaco', country: 'Monaco', lat: 43.7384, lon: 7.4246 },
  // Spain
  madrid: { name: 'Madrid', country: 'Spain', lat: 40.4168, lon: -3.7038 },
  toledo: { name: 'Toledo', country: 'Spain', lat: 39.8628, lon: -4.0273 },
  barcelona: { name: 'Barcelona', country: 'Spain', lat: 41.3874, lon: 2.1686 },
  // Germany
  munich: { name: 'Munich', country: 'Germany', lat: 48.1351, lon: 11.582 },
  // Austria
  innsbruck: { name: 'Innsbruck', country: 'Austria', lat: 47.2692, lon: 11.4041 },
  salzburg: { name: 'Salzburg', country: 'Austria', lat: 47.8095, lon: 13.055 },
  hallstatt: { name: 'Hallstatt', country: 'Austria', lat: 47.5622, lon: 13.6493 },
};

export type Trip = { id: string; label: string; short: string; color: string; stops: string[]; upcoming?: string[] };

export const trips: Trip[] = [
  {
    id: 'w2019', label: 'Winter 2019', short: 'Italy & Paris', color: 'var(--crema)',
    stops: ['rome', 'tivoli', 'naples', 'pompeii', 'sorrento', 'amalfi', 'ravello', 'sorrento', 'capri', 'naples', 'florence', 'milan', 'paris'],
  },
  {
    id: 's2023', label: 'Summer 2023', short: 'Alps & Normandy', color: 'var(--line-chi)',
    stops: ['milan', 'blausee', 'iseltwald', 'interlaken', 'grindelwald', 'jungfraujoch', 'interlaken', 'zurich', 'paris', 'msm', 'rouen', 'paris'],
  },
  {
    id: 'w2025', label: 'Winter 2025–26', short: 'Spain & the Riviera', color: 'var(--accent)',
    stops: ['madrid', 'toledo', 'madrid', 'barcelona', 'nice', 'menton', 'eze', 'nice', 'monaco', 'cannes', 'nice', 'portgrimaud', 'sttropez', 'nice', 'paris', 'strasbourg', 'paris'],
  },
  {
    id: 'w2026', label: 'Winter 2026–27', short: 'Bavaria, Austria & Swiss Alps', color: 'var(--line-nyc)',
    stops: ['munich', 'innsbruck', 'salzburg', 'hallstatt', 'salzburg', 'interlaken', 'aletsch', 'interlaken', 'gstaad', 'interlaken', 'montreux', 'interlaken', 'geneva', 'paris', 'rouen', 'deauville', 'trouville', 'paris'],
    upcoming: ['geneva', 'rouen', 'deauville', 'trouville'],
  },
];
