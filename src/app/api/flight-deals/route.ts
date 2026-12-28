import { NextResponse } from 'next/server';

const CITY_NAMES: Record<string, string> = {
  NYC: 'New York', LON: 'London', LAX: 'Los Angeles', TYO: 'Tokyo', PAR: 'Paris',
  MIA: 'Miami', BCN: 'Barcelona', SFO: 'San Francisco', SYD: 'Sydney', CHI: 'Chicago',
  DXB: 'Dubai', BKK: 'Bangkok', DPS: 'Bali', ROM: 'Rome', AMS: 'Amsterdam',
  SIN: 'Singapore', LIS: 'Lisbon', ATH: 'Athens', CUN: 'Cancun', HNL: 'Honolulu',
  BOS: 'Boston', ORL: 'Orlando', IST: 'Istanbul', DEL: 'New Delhi', BOM: 'Mumbai',
};

// High-demand US-origin international routes
const US_ROUTES = [
  { origin: 'NYC', destination: 'LON' },
  { origin: 'LAX', destination: 'TYO' },
  { origin: 'NYC', destination: 'PAR' },
  { origin: 'MIA', destination: 'BCN' },
  { origin: 'CHI', destination: 'DXB' },
  { origin: 'NYC', destination: 'DPS' },
  { origin: 'LAX', destination: 'BKK' },
  { origin: 'SFO', destination: 'TYO' },
  { origin: 'NYC', destination: 'ROM' },
  { origin: 'MIA', destination: 'CUN' },
];

// High-demand India-origin international routes
const IN_ROUTES = [
  { origin: 'DEL', destination: 'DXB' },
  { origin: 'BOM', destination: 'DXB' },
  { origin: 'DEL', destination: 'BKK' },
  { origin: 'BOM', destination: 'SIN' },
  { origin: 'DEL', destination: 'LON' },
  { origin: 'BOM', destination: 'DPS' },
  { origin: 'DEL', destination: 'SIN' },
  { origin: 'BOM', destination: 'BKK' },
];

export async function GET(request: Request) {
  try {
    const token = process.env.TRAVELPAYOUTS_API_TOKEN;

    if (!token) {
      return NextResponse.json({ deals: [], configured: false });
    }

    const region = new URL(request.url).searchParams.get("region");
    const ROUTES = region === "in" ? IN_ROUTES : US_ROUTES;

    const results = await Promise.allSettled(
      ROUTES.map(async (route) => {
        const url = `https://api.travelpayouts.com/aviasales/v3/prices_for_dates?origin=${route.origin}&destination=${route.destination}&currency=usd&limit=1&sorting=price&token=${token}`;
        const response = await fetch(url, { next: { revalidate: 3600 } });
        if (!response.ok) return null;
        const data = await response.json();
        if (!data.success || !data.data || data.data.length === 0) return null;
        const cheapest = data.data[0];
        return {
          origin: route.origin,
          originCity: CITY_NAMES[route.origin] || route.origin,
          destination: route.destination,
          destinationCity: CITY_NAMES[route.destination] || route.destination,
          price: Math.round(cheapest.price || cheapest.value),
          currency: 'USD',
          departure_at: cheapest.departure_at || cheapest.depart_date || null,
          return_at: cheapest.return_at || cheapest.return_date || null,
          airline: cheapest.airline || '',
          oneWay: !cheapest.return_at && !cheapest.return_date,
        };
      })
    );

    const deals = results
      .map((r) => (r.status === 'fulfilled' ? r.value : null))
      .filter((d): d is NonNullable<typeof d> => d !== null && d.price > 0)
      .sort((a, b) => a.price - b.price);

    return NextResponse.json({ deals, configured: true });
  } catch (error) {
    console.error('Flight deals API error:', error);
    return NextResponse.json({ deals: [], configured: true });
  }
}
