import Link from 'next/link';
import { tourProducts } from '@/data/tour-products';
import { AFFILIATE_LINKS as L } from '@/data/affiliate-links';

interface ToursWidgetProps {
  city?: string;
  partnerId?: string;
}

function formatInr(n: number) {
  return '₹' + n.toLocaleString('en-IN');
}

// Real top-rated experiences from GetYourGuide, replacing the old broken
// embed (fake partner-id tracked nothing). Deep links swap to tracked
// tpx.lu links once the GYG program completes Travelpayouts auto-review.
export default function ToursWidget({ city = '' }: ToursWidgetProps) {
  const isIndia = /india/i.test(city);
  const featured = isIndia
    ? null
    : Object.entries(tourProducts)
        .slice(0, 4)
        .flatMap(([dest, dp]) =>
          dp.products.slice(0, 1).map((p) => ({ ...p, dest }))
        );

  if (isIndia) {
    return (
      <div className="bg-white rounded-xl p-6">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            Book Tours & Activities
          </h3>
          <p className="text-gray-600">
            Real experiences across India — instant confirmation, most with free cancellation
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <a
            href={L.klook}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="block border-2 border-gray-100 hover:border-blue-300 rounded-xl p-5 transition-all hover:shadow-lg"
          >
            <div className="font-bold text-lg text-gray-900 mb-1">Klook — India Activities</div>
            <p className="text-sm text-gray-600 mb-3">Skip-the-line tickets, day trips, and experiences across Indian destinations.</p>
            <span className="text-blue-600 font-semibold text-sm">Browse on Klook →</span>
          </a>
          <Link
            href="/tours/domestic"
            className="block border-2 border-gray-100 hover:border-blue-300 rounded-xl p-5 transition-all hover:shadow-lg"
          >
            <div className="font-bold text-lg text-gray-900 mb-1">Curated India Tour Packages</div>
            <p className="text-sm text-gray-600 mb-3">Kashmir, Rajasthan, Kerala, the Himalaya — full itineraries with real guidance.</p>
            <span className="text-blue-600 font-semibold text-sm">Explore packages →</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">
          Top-Rated Tours & Activities
        </h3>
        <p className="text-gray-600">
          Real experiences with verified traveler ratings — most with free cancellation
        </p>
      </div>

      <div className="space-y-3">
        {(featured || []).map((p, idx) => (
          <a
            key={idx}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="flex items-center justify-between gap-4 border-2 border-gray-100 hover:border-blue-300 rounded-xl p-4 transition-all hover:shadow-lg group"
          >
            <div className="flex-1 min-w-0">
              <div className="font-bold text-gray-900 group-hover:text-blue-600 leading-snug truncate">{p.name}</div>
              {p.rating && (
                <div className="flex items-center gap-1 text-sm mt-1">
                  <span className="text-amber-500">★</span>
                  <span className="font-semibold">{p.rating}</span>
                </div>
              )}
            </div>
            <div className="text-right shrink-0">
              <div className="text-xs text-gray-500">from</div>
              <div className="text-lg font-bold">{formatInr(p.priceInr)}</div>
            </div>
          </a>
        ))}
      </div>

      <div className="text-center mt-6">
        <a
          href="https://www.getyourguide.com/"
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold py-3 px-8 rounded-lg hover:shadow-xl transform hover:scale-105 transition-all"
        >
          Browse All Tours & Activities →
        </a>
      </div>
    </div>
  );
}
