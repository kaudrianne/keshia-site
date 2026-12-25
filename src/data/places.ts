// Places I've been in Europe, told as a ride: one trip after another, stop by stop.
// Only places and seasons go here: never hotels, flights or exact dates.
//
// Add a city:   add it to `places` with a `view` (what the window shows) and optional `marks`.
// Add a trip:   copy a block in `trips`; list its stops in order with a one-line note each.
// Your story:   replace any `note` with your own line. Keep it to one sentence.
// Photos:       later, add `photo: 'file.jpg'` to a stop (file goes in public/places/).
//
// view:  'city' | 'coast' | 'hill' | 'alps'
// marks: extra things that roll past the window:
//        'lake' 'dome' 'spires' 'eiffel' 'vesuvius' 'fortress' 'abbey' 'castle' 'jet' 'church' 'chalets'

export type View = 'city' | 'coast' | 'hill' | 'alps';
export type Mark = 'lake' | 'dome' | 'spires' | 'eiffel' | 'vesuvius' | 'fortress' | 'abbey' | 'castle' | 'jet' | 'church' | 'chalets';
export type Place = { name: string; country: string; view: View; marks?: Mark[] };

export const places: Record<string, Place> = {
  // Italy
  rome: { name: 'Rome', country: 'Italy', view: 'city', marks: ['dome'] },
  tivoli: { name: 'Tivoli', country: 'Italy', view: 'hill' },
  naples: { name: 'Naples', country: 'Italy', view: 'coast', marks: ['vesuvius'] },
  pompeii: { name: 'Pompeii', country: 'Italy', view: 'hill', marks: ['vesuvius'] },
  sorrento: { name: 'Sorrento', country: 'Italy', view: 'coast', marks: ['vesuvius'] },
  amalfi: { name: 'Amalfi Coast', country: 'Italy', view: 'coast' },
  ravello: { name: 'Ravello', country: 'Italy', view: 'hill' },
  capri: { name: 'Capri', country: 'Italy', view: 'coast' },
  florence: { name: 'Florence', country: 'Italy', view: 'city', marks: ['dome'] },
  milan: { name: 'Milan', country: 'Italy', view: 'city', marks: ['spires'] },
  // Switzerland
  blausee: { name: 'Blausee', country: 'Switzerland', view: 'alps', marks: ['lake'] },
  iseltwald: { name: 'Iseltwald', country: 'Switzerland', view: 'alps', marks: ['lake', 'chalets'] },
  interlaken: { name: 'Interlaken', country: 'Switzerland', view: 'alps', marks: ['lake'] },
  grindelwald: { name: 'Grindelwald', country: 'Switzerland', view: 'alps', marks: ['chalets'] },
  jungfraujoch: { name: 'Jungfraujoch', country: 'Switzerland', view: 'alps' },
  zurich: { name: 'Zurich', country: 'Switzerland', view: 'city', marks: ['lake', 'spires'] },
  aletsch: { name: 'Aletsch Glacier', country: 'Switzerland', view: 'alps' },
  gstaad: { name: 'Gstaad', country: 'Switzerland', view: 'alps', marks: ['chalets'] },
  montreux: { name: 'Montreux', country: 'Switzerland', view: 'alps', marks: ['lake', 'castle'] },
  geneva: { name: 'Geneva', country: 'Switzerland', view: 'city', marks: ['lake', 'jet'] },
  // France
  paris: { name: 'Paris', country: 'France', view: 'city', marks: ['eiffel'] },
  msm: { name: 'Mont-Saint-Michel', country: 'France', view: 'coast', marks: ['abbey'] },
  rouen: { name: 'Rouen', country: 'France', view: 'city', marks: ['spires'] },
  deauville: { name: 'Deauville', country: 'France', view: 'coast' },
  trouville: { name: 'Trouville-sur-Mer', country: 'France', view: 'coast' },
  strasbourg: { name: 'Strasbourg', country: 'France', view: 'city', marks: ['spires'] },
  nice: { name: 'Nice', country: 'France', view: 'coast' },
  menton: { name: 'Menton', country: 'France', view: 'coast' },
  eze: { name: 'Èze', country: 'France', view: 'hill' },
  cannes: { name: 'Cannes', country: 'France', view: 'coast' },
  portgrimaud: { name: 'Port Grimaud', country: 'France', view: 'coast' },
  sttropez: { name: 'Saint-Tropez', country: 'France', view: 'coast' },
  // Monaco
  monaco: { name: 'Monaco', country: 'Monaco', view: 'coast' },
  // Spain
  madrid: { name: 'Madrid', country: 'Spain', view: 'city' },
  toledo: { name: 'Toledo', country: 'Spain', view: 'hill' },
  barcelona: { name: 'Barcelona', country: 'Spain', view: 'city', marks: ['spires'] },
  // Germany
  munich: { name: 'Munich', country: 'Germany', view: 'city', marks: ['spires'] },
  // Austria
  innsbruck: { name: 'Innsbruck', country: 'Austria', view: 'alps' },
  salzburg: { name: 'Salzburg', country: 'Austria', view: 'alps', marks: ['fortress'] },
  hallstatt: { name: 'Hallstatt', country: 'Austria', view: 'alps', marks: ['lake', 'church'] },
};

export type Stop = { id: string; note: string; photo?: string };
export type Trip = { id: string; label: string; short: string; season: 'winter' | 'summer'; color: string; stops: Stop[] };

export const trips: Trip[] = [
  {
    id: 'w2019', label: 'Winter 2019', short: 'Italy & Paris', season: 'winter', color: 'var(--crema)',
    stops: [
      { id: 'rome', note: "St. Peter's, the Colosseum and the Trevi Fountain." },
      { id: 'tivoli', note: "Villa d'Este and its terraces of fountains." },
      { id: 'pompeii', note: 'A Roman city, still standing under Vesuvius.' },
      { id: 'sorrento', note: 'Our base on the cliffs above the bay.' },
      { id: 'amalfi', note: 'Towns stacked on cliffs above the sea.' },
      { id: 'ravello', note: 'Villa Cimbrone, high above the coast.' },
      { id: 'capri', note: 'The Blue Grotto.' },
      { id: 'naples', note: 'Castel Nuovo and Teatro San Carlo, by the bay.' },
      { id: 'florence', note: 'The Duomo, Ponte Vecchio and the view from Piazzale Michelangelo.' },
      { id: 'milan', note: 'The Duomo and the Galleria.' },
      { id: 'paris', note: 'Christmas Day at Disneyland, then the Louvre and the Eiffel Tower.' },
    ],
  },
  {
    id: 's2023', label: 'Summer 2023', short: 'Alps & Normandy', season: 'summer', color: 'var(--line-chi)',
    stops: [
      { id: 'milan', note: 'Landing day, and cafés around the Duomo.' },
      { id: 'blausee', note: 'A small lake, famously clear and blue.' },
      { id: 'iseltwald', note: 'The lakeside pier from Crash Landing on You.' },
      { id: 'interlaken', note: 'A town between two lakes, under the Jungfrau.' },
      { id: 'grindelwald', note: 'Where the train up the mountain starts.' },
      { id: 'jungfraujoch', note: 'Snow in June, at the highest railway station in Europe.' },
      { id: 'zurich', note: 'Old Town, the Grossmünster and the lake.' },
      { id: 'paris', note: 'A family photoshoot, then Saint-Honoré.' },
      { id: 'msm', note: 'An abbey on a rock that the tide surrounds.' },
      { id: 'rouen', note: "A night in Normandy's old capital." },
    ],
  },
  {
    id: 'w2025', label: 'Winter 2025–26', short: 'Spain & the Riviera', season: 'winter', color: 'var(--accent)',
    stops: [
      { id: 'madrid', note: 'Puerta del Sol, Plaza Mayor and the Temple of Debod.' },
      { id: 'toledo', note: "Spain's old capital, on a hill above the river." },
      { id: 'barcelona', note: 'Sagrada Família and the old squares.' },
      { id: 'nice', note: 'Our base on the Riviera.' },
      { id: 'menton', note: 'The old town and coffee by the sea.' },
      { id: 'eze', note: 'A stone village with a garden above the sea.' },
      { id: 'monaco', note: 'The palace, the cathedral and Monte Carlo.' },
      { id: 'cannes', note: 'The film-festival beachfront.' },
      { id: 'portgrimaud', note: 'A village with canals instead of streets.' },
      { id: 'sttropez', note: 'Yachts in the old port.' },
      { id: 'paris', note: 'A dinner cruise on the Seine, and New Year in Paris.' },
      { id: 'strasbourg', note: 'Old Town, the cathedral and Teddy Bear Street.' },
    ],
  },
  {
    id: 'w2026', label: 'Winter 2026–27', short: 'Bavaria, Austria & the Swiss Alps', season: 'winter', color: 'var(--line-nyc)',
    stops: [
      { id: 'munich', note: 'A free day of bakeries, coffee and the Christmas market.' },
      { id: 'innsbruck', note: 'The Golden Roof, with the Alps right behind it.', photo: 'innsbruck.jpg' },
      { id: 'salzburg', note: "Mozart's birthplace and the Christmas market at Domplatz." },
      { id: 'hallstatt', note: 'A salt mine, a skywalk and the lake.', photo: 'hallstatt.jpg' },
      { id: 'interlaken', note: 'Back again, this time in snow.' },
      { id: 'aletsch', note: 'The largest glacier in the Alps, from Moosfluh.' },
      { id: 'gstaad', note: 'A town of chalets and boutiques.' },
      { id: 'montreux', note: 'Château de Chillon and the Freddie Mercury statue.' },
      { id: 'geneva', note: "The Jet d'Eau and Noël au Quai." },
      { id: 'paris', note: 'Back in Paris.' },
      { id: 'rouen', note: 'Back in Normandy.' },
      { id: 'deauville', note: 'Beaches and boardwalks on the Normandy coast.' },
      { id: 'trouville', note: 'The fishing port next door.' },
    ],
  },
];
