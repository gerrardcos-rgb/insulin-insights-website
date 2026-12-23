export type Location = {
  id: string;
  name: string;
  note?: string;
  address: string;
  suburb: string;
  postcode: string;
  phone: string;
  email: string;
  bookingLabel: string;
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
    email: 'admin@beachsideep.com.au',
    bookingLabel: 'Book directly',
    availability: 'Mondays',
    mapsQuery: 'Beachside Exercise Physiology Mordialloc',
    mapEmbedSrc: 'https://www.google.com/maps?q=Beachside+Exercise+Physiology+Unit+4%2F270+Lower+Dandenong+Road+Mordialloc+VIC+3195&output=embed',
    geo: { lat: -37.9915, lng: 145.0886 },
  },
  {
    id: 'keysborough',
    name: 'Keysborough SuperClinic',
    address: 'Parkmore Shopping Centre, L01 F01A, Keysborough VIC 3173',
    suburb: 'Keysborough',
    postcode: '3173',
    phone: '03 9488 0555',
    email: 'admin@keysboroughsuperclinic.au',
    bookingLabel: 'Book directly',
    availability: 'Thursday afternoons (weekly)',
    mapsQuery: 'Keysborough SuperClinic Parkmore Shopping Centre Keysborough',
    mapEmbedSrc: 'https://www.google.com/maps?q=Keysborough+SuperClinic+Parkmore+Shopping+Centre+Keysborough+VIC+3173&output=embed',
    geo: { lat: -37.9892, lng: 145.1735 },
  },
  {
    id: 'clayton-monash-house',
    name: 'Monash House',
    address: '271 Clayton Road, Clayton VIC 3168',
    suburb: 'Clayton',
    postcode: '3168',
    phone: '0403 746 862',
    email: 'info@insulininsightsgroup.com',
    bookingLabel: 'Book with Sharon',
    availability: 'Alternate Thursday mornings & Saturdays',
    mapsQuery: 'Monash House 271 Clayton Road Clayton VIC 3168',
    mapEmbedSrc: 'https://www.google.com/maps?q=Monash+House+271+Clayton+Road+Clayton+VIC+3168&output=embed',
    geo: { lat: -37.9150, lng: 145.1300 },
  },
  {
    id: 'clayton-monash-obstetrics',
    name: 'Monash Obstetrics',
    note: 'Pregnancy only',
    address: '15 Murray Street, Clayton VIC 3168',
    suburb: 'Clayton',
    postcode: '3168',
    phone: '1300 121 000',
    email: 'reception@monashobstetrics.com.au',
    bookingLabel: 'Book directly',
    availability: 'One Wednesday per fortnight',
    mapsQuery: 'Monash Obstetrics 15 Murray Street Clayton VIC 3168',
    mapEmbedSrc: 'https://www.google.com/maps?q=Monash+Obstetrics+15+Murray+Street+Clayton+VIC+3168&output=embed',
    geo: { lat: -37.9182, lng: 145.1232 },
  },
];
