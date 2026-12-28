// Central registry of Travelpayouts affiliate links (marker 250882 embedded).
// Generated via the Travelpayouts dashboard link tool — do not hand-edit URLs.

export const AFFILIATE_LINKS = {
  // eSIM providers
  yesim: 'https://yesim.tpx.lu/EnjNbyOC',
  gigsky: 'https://gigsky.tpx.lu/DNHw89G4',
  airalo: 'https://airalo.tpx.lu/fiC7fc89',

  // Attraction tickets & passes
  tiqets: 'https://tiqets.tpx.lu/ziOx8RJC',
  tiqetsParis: 'https://tiqets.tpx.lu/4fuBY2Iq',
  tiqetsDubai: 'https://tiqets.tpx.lu/sqr5WOkS',
  tiqetsNyc: 'https://tiqets.tpx.lu/ZaT6dP1e',
  tiqetsTokyo: 'https://tiqets.tpx.lu/E7K96EEN',
  tiqetsBangkok: 'https://tiqets.tpx.lu/JEUTbafY',
  tiqetsRome: 'https://tiqets.tpx.lu/DDRAyHKC',
  gocity: 'https://gocity.tpx.lu/FyKaxfJo',
  klook: 'https://klook.tpx.lu/aqsmOTIa',

  // Services
  airhelp: 'https://airhelp.tpx.lu/VgNuZO5E',
  welcomePickups: 'https://tpx.lu/yZccr5UO',
  getrentacar: 'https://getrentacar.tpx.lu/DTP5kERx',
  discovercars: 'https://discovercars.tpx.lu/jVRgH4gR',
  economybookings: 'https://economybookings.tpx.lu/GeHiQwJu',
  saily: 'https://saily.tpx.lu/a4rYriPN',
  kiwi: 'https://kiwi.tpx.lu/P82UGx3o',
} as const;

// Booking.com affiliate id used across hotel deep links
export const BOOKING_AID = '338584';

export function bookingCityUrl(cityName: string): string {
  return `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(cityName)}&aid=${BOOKING_AID}`;
}
