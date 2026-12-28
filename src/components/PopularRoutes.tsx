'use client';

import { useEffect, useState } from 'react';

interface Route {
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
}

interface LivePrice {
  key: string;
  price: number;
  currency: string;
}

const US_ROUTES: Route[] = [
  { from: 'New York', fromCode: 'NYC', to: 'London', toCode: 'LON' },
  { from: 'Los Angeles', fromCode: 'LAX', to: 'Tokyo', toCode: 'TYO' },
  { from: 'New York', fromCode: 'NYC', to: 'Paris', toCode: 'PAR' },
  { from: 'Chicago', fromCode: 'CHI', to: 'Dubai', toCode: 'DXB' },
  { from: 'New York', fromCode: 'NYC', to: 'Bali', toCode: 'DPS' },
  { from: 'Miami', fromCode: 'MIA', to: 'Cancun', toCode: 'CUN' },
];

const IN_ROUTES: Route[] = [
  { from: 'New Delhi', fromCode: 'DEL', to: 'Dubai', toCode: 'DXB' },
  { from: 'Mumbai', fromCode: 'BOM', to: 'Dubai', toCode: 'DXB' },
  { from: 'New Delhi', fromCode: 'DEL', to: 'Bangkok', toCode: 'BKK' },
  { from: 'Mumbai', fromCode: 'BOM', to: 'Singapore', toCode: 'SIN' },
  { from: 'New Delhi', fromCode: 'DEL', to: 'London', toCode: 'LON' },
  { from: 'Mumbai', fromCode: 'BOM', to: 'Bali', toCode: 'DPS' },
];

function detectRegion(): 'in' | 'us' {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz.startsWith('Asia/Kolkata') || tz.startsWith('Asia/Calcutta')) return 'in';
    const lang = navigator.language || '';
    if (/-IN$/i.test(lang)) return 'in';
  } catch {}
  return 'us';
}

export default function PopularRoutes() {
  const [region, setRegion] = useState<'in' | 'us'>('us');
  const [prices, setPrices] = useState<Record<string, number>>({});

  useEffect(() => {
    const r = detectRegion();
    setRegion(r);

    fetch(`/api/flight-deals?region=${r}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data?.deals) return;
        const map: Record<string, number> = {};
        for (const d of data.deals) {
          map[`${d.origin}-${d.destination}`] = d.price;
        }
        setPrices(map);
      })
      .catch(() => {});
  }, []);

  const routes = region === 'in' ? IN_ROUTES : US_ROUTES;

  const handleRouteSearch = (route: Route) => {
    const depDate = new Date();
    depDate.setDate(depDate.getDate() + 30);
    const depDay = String(depDate.getDate()).padStart(2, '0');
    const depMonth = String(depDate.getMonth() + 1).padStart(2, '0');

    const retDate = new Date();
    retDate.setDate(retDate.getDate() + 37);
    const retDay = String(retDate.getDate()).padStart(2, '0');
    const retMonth = String(retDate.getMonth() + 1).padStart(2, '0');

    const flightSearchCode = `${route.fromCode}${depDay}${depMonth}${route.toCode}${retDay}${retMonth}1`;

    const params = new URLSearchParams();
    params.append('flightSearch', flightSearchCode);
    params.append('marker', '250882');

    window.location.href = `https://book.gotraveled.com/?${params.toString()}`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {routes.map((route, index) => {
        const price = prices[`${route.fromCode}-${route.toCode}`];
        return (
          <div key={index} className="card p-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-lg font-semibold text-ink">{route.from}</p>
                <p className="text-sm text-ink/50">to</p>
                <p className="text-lg font-semibold text-ink">{route.to}</p>
              </div>
              {price ? (
                <div className="text-right">
                  <p className="text-sm text-ink/50">From</p>
                  <p className="text-2xl font-bold text-primary">${price}</p>
                </div>
              ) : (
                <div className="text-right">
                  <p className="text-sm text-ink/40">Live fares</p>
                  <p className="text-sm font-semibold text-primary">at search</p>
                </div>
              )}
            </div>
            <button
              onClick={() => handleRouteSearch(route)}
              className="btn-primary w-full"
            >
              Search Flights
            </button>
          </div>
        );
      })}
    </div>
  );
}
