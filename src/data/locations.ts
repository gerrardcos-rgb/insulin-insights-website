export type Location = {
  id: string;
  name: string;
  address: string;
  suburb: string;
  postcode: string;
  phone: string;
  availability: string;
  mapsQuery: string;
  mapEmbedSrc: string;
  geo: { lat: number; lng: number };
};

export const LOCATIONS: Location[] = [
  {
    id: 'mordialloc',
    name: 'Beachside Exercise Physiology',
    address: 'Unit 4/270 Lower Dandenong Road, Mordialloc VIC 3195',
    suburb: 'Mordialloc',
    postcode: '3195',
    phone: '0409 051 260',
    availability: 'Mondays',
    mapsQuery: 'Beachside Exercise Physiology Mordialloc',
    mapEmbedSrc: 'https://www.google.com/maps?q=Beachside+Exercise+Physiology+Unit+4%2F270+Lower+Dandenong+Road+Mordialloc+VIC+3195&output=embed',
    geo: { lat: -37.9915, lng: 145.0886 },
  },
  {
    id: 'keysborough',
    name: 'Keysborough Superclinic',
    address: 'Parkmore Shopping Centre, Keysborough VIC 3173',
    suburb: 'Keysborough',
    postcode: '3173',
    phone: '03 9488 0555',
    availability: 'Saturdays (bi-monthly)',
    mapsQuery: 'Keysborough Superclinic Parkmore',
    mapEmbedSrc: 'https://www.google.com/maps?q=Keysborough+Superclinic+Parkmore+Shopping+Centre+Keysborough+VIC+3173&output=embed',
    geo: { lat: -37.9892, lng: 145.1735 },
  },
];
