'use client';

import { useEffect, useState } from 'react';
import { FaPlane, FaArrowRight } from 'react-icons/fa';

interface FlightDeal {
  origin: string;
  originCity: string;
  destination: string;
  destinationCity: string;
  price: number;
  currency: string;
  departure_at: string | null;
  return_at: string | null;
  airline: string;
  oneWay: boolean;
}

const FlightDealsWidget = ({ limit = 6 }: { limit?: number }) => {
  const [deals, setDeals] = useState<FlightDeal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const response = await fetch('/api/flight-deals');
        if (response.ok) {
          const data = await response.json();
          if (data.deals && data.deals.length > 0) {
            setDeals(data.deals.slice(0, limit));
          }
        }
      } catch (err) {
        console.error('Error fetching deals:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDeals();
  }, [limit]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-ink/60 text-sm">Finding today&rsquo;s best fares...</p>
        </div>
      </div>
    );
  }

  // No real deals available — show an honest CTA instead of invented prices
  if (deals.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-ink/60 mb-6">Live deal prices are being refreshed. Search your route for real-time fares.</p>
        <a
          href="https://book.gotraveled.com/"
          className="inline-flex items-center gap-2 bg-accent text-ink font-semibold px-8 py-3.5 rounded-full hover:brightness-110 transition"
        >
          Search flights <FaArrowRight />
        </a>
      </div>
    );
  }

  const formatDate = (iso: string | null) => {
    if (!iso) return null;
    const d = new Date(iso);
    if (isNaN(d.getTime())) return null;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const buildSearchUrl = (deal: FlightDeal) => {
    const dep = deal.departure_at ? new Date(deal.departure_at) : null;
    if (!dep || isNaN(dep.getTime())) {
      return `https://book.gotraveled.com/?marker=250882`;
    }
    const depDay = String(dep.getDate()).padStart(2, '0');
    const depMonth = String(dep.getMonth() + 1).padStart(2, '0');

    let flightSearchCode: string;
    if (!deal.oneWay && deal.return_at) {
      const ret = new Date(deal.return_at);
      if (!isNaN(ret.getTime())) {
        const retDay = String(ret.getDate()).padStart(2, '0');
        const retMonth = String(ret.getMonth() + 1).padStart(2, '0');
        flightSearchCode = `${deal.origin}${depDay}${depMonth}${deal.destination}${retDay}${retMonth}1`;
      } else {
        flightSearchCode = `${deal.origin}${depDay}${depMonth}${deal.destination}1`;
      }
    } else {
      flightSearchCode = `${deal.origin}${depDay}${depMonth}${deal.destination}1`;
    }

    const params = new URLSearchParams();
    params.append('flightSearch', flightSearchCode);
    params.append('marker', '250882');
    return `https://book.gotraveled.com/?${params.toString()}`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {deals.map((deal, index) => {
        const depStr = formatDate(deal.departure_at);
        const retStr = formatDate(deal.return_at);
        return (
          <div key={index} className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow border border-ink/10 flex flex-col">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3 w-full">
                <div className="text-left">
                  <p className="text-xl font-bold text-ink leading-tight">{deal.destinationCity}</p>
                  <p className="text-xs text-ink/50">from {deal.originCity}</p>
                </div>
                <FaPlane className="text-primary text-lg ml-auto shrink-0" />
              </div>
            </div>

            <div className="bg-sand rounded-xl p-4 mb-4">
              <p className="text-xs uppercase tracking-wider text-ink/50 mb-1">{deal.oneWay ? 'One way from' : 'Round trip from'}</p>
              <p className="text-3xl font-bold text-primary">${deal.price}</p>
            </div>

            {(depStr || retStr) && (
              <div className="text-sm text-ink/70 mb-5 space-y-1">
                {depStr && (
                  <p className="flex justify-between">
                    <span>Depart</span>
                    <span className="font-semibold text-ink">{depStr}</span>
                  </p>
                )}
                {retStr && !deal.oneWay && (
                  <p className="flex justify-between">
                    <span>Return</span>
                    <span className="font-semibold text-ink">{retStr}</span>
                  </p>
                )}
              </div>
            )}

            <a
              href={buildSearchUrl(deal)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto block w-full bg-primary text-white text-center font-semibold py-3 px-4 rounded-full hover:bg-ink transition-colors"
            >
              View Deal <FaArrowRight className="inline ml-2" />
            </a>
          </div>
        );
      })}
    </div>
  );
};

export default FlightDealsWidget;
