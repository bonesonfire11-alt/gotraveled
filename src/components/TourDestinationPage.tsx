import Image from 'next/image';
import Link from 'next/link';
import TourInquiryForm from '@/components/TourInquiryForm';
import { AFFILIATE_LINKS as L } from '@/data/affiliate-links';
import { tourProducts } from '@/data/tour-products';

export interface TourDestination {
  slug: string;
  name: string;
  region: string;
  country: string;
  tagline: string;
  title: string;
  description: string;
  heroImage: string;
  duration: string;
  bestTime: string;
  airport: string;
  airportCode: string;
  aboutPara1: string;
  aboutPara2: string;
  attractions: { name: string; description: string; image: string }[];
  highlights: string[];
  packList: string[];
  travelTips: string[];
  howToReach: { air: string; road: string; train: string };
  peakSeasonNote: string;
  bookingNote?: string;
  international?: boolean;
  relatedSlugs: { slug: string; name: string; image: string }[];
}

function formatInr(n: number) {
  return '₹' + n.toLocaleString('en-IN');
}

export default function TourDestinationPage({ d }: { d: TourDestination }) {
  const basePath = d.international ? '/tours/international' : '/tours/domestic';
  const parentLabel = d.international ? 'International' : 'Domestic';
  const products = tourProducts[d.slug];

  return (
    <div>
      <section className="relative h-[600px]">
        <Image src={d.heroImage} alt={d.name} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <nav className="text-sm mb-4">
              <Link href="/tours" className="hover:underline">Tours</Link> /{' '}
              <Link href={basePath} className="hover:underline ml-1">{parentLabel}</Link> /{' '}
              <span className="ml-1">{d.name}</span>
            </nav>
            <h1 className="text-5xl md:text-7xl font-bold mb-4">{d.title}</h1>
            <p className="text-xl max-w-3xl mx-auto">{d.tagline}</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6 bg-sand rounded-xl">
              <div className="text-4xl mb-3">⏱️</div>
              <h3 className="font-bold text-lg mb-2">Best Duration</h3>
              <p className="text-gray-700">{d.duration}</p>
            </div>
            <div className="text-center p-6 bg-sand rounded-xl">
              <div className="text-4xl mb-3">🌡️</div>
              <h3 className="font-bold text-lg mb-2">Best Time</h3>
              <p className="text-gray-700">{d.bestTime}</p>
            </div>
            <div className="text-center p-6 bg-sand rounded-xl">
              <div className="text-4xl mb-3">✈️</div>
              <h3 className="font-bold text-lg mb-2">Nearest Airport</h3>
              <p className="text-gray-700">{d.airport}</p>
            </div>
          </div>

          <div className="prose prose-lg max-w-4xl">
            <h2 className="text-3xl font-bold mb-6">About {d.name}</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">{d.aboutPara1}</p>
            <p className="text-gray-700 text-lg leading-relaxed">{d.aboutPara2}</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">Places You Will Visit</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {d.attractions.map((attraction, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all">
                <div className="relative h-64">
                  <Image src={attraction.image} alt={attraction.name} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-blue-600">{attraction.name}</h3>
                  <p className="text-gray-700 leading-relaxed">{attraction.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {products && (
        <section className="py-16 bg-white">
          <div className="container-custom">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-bold mb-4">Top-Rated Tours &amp; Activities in {d.name}</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Real experiences with verified traveler ratings — book ahead, most with free cancellation.
                Prices in INR; the exact rate for your dates shows at checkout.
              </p>
            </div>
            <div className="space-y-4">
              {products.products.map((p, idx) => (
                <a
                  key={idx}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 bg-white border-2 border-gray-100 hover:border-blue-300 rounded-xl p-5 transition-all hover:shadow-lg group"
                >
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 leading-snug mb-1">{p.name}</h3>
                    {p.rating && (
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-amber-500">★</span>
                        <span className="font-semibold">{p.rating}</span>
                        <span className="text-gray-500">verified rating</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-1">
                    <div className="text-right">
                      <div className="text-xs text-gray-500">from</div>
                      <div className="text-2xl font-bold text-gray-900">{formatInr(p.priceInr)}</div>
                    </div>
                    <span className="inline-flex items-center gap-1 bg-blue-600 text-white font-semibold text-sm py-2 px-4 rounded-lg group-hover:bg-blue-700 transition-colors whitespace-nowrap">
                      Check availability →
                    </span>
                  </div>
                </a>
              ))}
            </div>
            <div className="text-center mt-8">
              <a
                href={products.browseUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:underline"
              >
                Browse all {d.name} experiences on GetYourGuide →
              </a>
              <p className="text-xs text-gray-400 mt-3">
                Partner links — we may earn a commission at no cost to you. Instant confirmation, most with free cancellation.
              </p>
            </div>
          </div>
        </section>
      )}

      <section className={`py-16 ${products ? 'bg-cream' : 'bg-white'}`}>
        <div className="container-custom">
          <div className="bg-gradient-to-br from-ink to-ink/90 text-white rounded-2xl p-8 md:p-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Book activities in {d.name} before you go</h2>
            <p className="text-white/75 mb-6 leading-relaxed">
              {d.bookingNote ||
                'The popular experiences sell out in season — skip-the-line tickets, day trips, and guided tours are cheaper booked ahead than arranged on the spot.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={L.klook}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center justify-center gap-2 bg-accent text-ink font-bold py-3 px-6 rounded-lg hover:shadow-xl transition-all"
              >
                Browse activities on Klook →
              </a>
              <a
                href={L.tiqets}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white font-semibold py-3 px-6 rounded-lg hover:border-white transition-all"
              >
                Attraction tickets on Tiqets →
              </a>
            </div>
            <p className="text-xs text-white/50 mt-4">
              Partner links — we may earn a commission at no cost to you. Instant confirmation, most with free cancellation.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">Package Highlights</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {d.highlights.map((highlight, idx) => (
              <div key={idx} className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                <span className="text-green-600 text-2xl">✓</span>
                <span className="text-gray-800 font-medium">{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">Important Information</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-4 text-blue-600">What to Pack</h3>
              <ul className="space-y-2 text-gray-700">
                {d.packList.map((item, i) => <li key={i}>• {item}</li>)}
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-4 text-blue-600">Travel Tips</h3>
              <ul className="space-y-2 text-gray-700">
                {d.travelTips.map((tip, i) => <li key={i}>• {tip}</li>)}
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-4 text-blue-600">Best Season</h3>
              <p className="text-gray-700 mb-2"><strong>Peak Season:</strong> {d.bestTime}</p>
              <p className="text-gray-700">{d.peakSeasonNote}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-bold mb-4 text-blue-600">How to Reach</h3>
              <p className="text-gray-700 mb-2"><strong>By Air:</strong> {d.howToReach.air}</p>
              <p className="text-gray-700 mb-2"><strong>By Road:</strong> {d.howToReach.road}</p>
              <p className="text-gray-700"><strong>By Train:</strong> {d.howToReach.train}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <TourInquiryForm tourName={d.title} destination={`${d.name}, ${d.country}`} />
          </div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">Related Destinations</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {d.relatedSlugs.map((rel) => (
              <Link key={rel.slug} href={`${basePath}/${rel.slug}`} className="group">
                <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden">
                  <div className="relative h-48">
                    <Image src={rel.image} alt={rel.name} fill className="object-cover" />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-bold text-lg group-hover:text-blue-600">{rel.name}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
