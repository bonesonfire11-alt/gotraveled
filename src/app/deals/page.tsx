import type { Metadata } from 'next';
import FlightDealsWidget from '@/components/widgets/FlightDealsWidget';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cheap Flight Deals Today — Real-Time Low Fares | GoTraveled',
  description: 'Live flight deals updated hourly: cheap round-trip and one-way fares from New York, Los Angeles, Miami, Chicago and San Francisco to London, Tokyo, Paris, Dubai, Bali and more.',
  keywords: 'cheap flight deals, flight deals today, cheap flights, last minute flights, airfare deals, discount flights',
  alternates: { canonical: 'https://gotraveled.com/deals' },
  openGraph: {
    title: 'Cheap Flight Deals Today — Real-Time Low Fares | GoTraveled',
    description: 'Live flight deals updated hourly from major US cities to top worldwide destinations.',
    url: 'https://gotraveled.com/deals',
    siteName: 'GoTraveled',
    type: 'website',
  },
};

export default function DealsPage() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="bg-ink text-white py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent font-semibold uppercase tracking-[0.2em] text-xs mb-4">Updated hourly</p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold mb-5 leading-tight">
            Today&rsquo;s cheapest flight deals
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Real fares pulled live from hundreds of airlines and travel agencies. Every price is what someone actually paid or was quoted recently &mdash; not a marketing number.
          </p>
        </div>
      </section>

      {/* Deals grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <FlightDealsWidget limit={10} />

        <div className="mt-10 text-center">
          <p className="text-ink/50 text-sm max-w-xl mx-auto">
            Prices are cached snapshots refreshed hourly and can change at booking time &mdash; airlines reprice constantly.
            Click through to see the live fare for your dates.
          </p>
        </div>
      </section>

      {/* SEO content */}
      <section className="bg-sand py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-ink mb-6">How to actually get these fares</h2>
          <div className="space-y-5 text-ink/80 leading-relaxed">
            <p>
              The deals above are real, but they reward flexibility. The cheapest fares almost always involve one or more of:
              midweek departure dates (Tuesday and Wednesday are consistently cheapest), a layover instead of flying direct,
              or booking 6&ndash;10 weeks out for international routes.
            </p>
            <p>
              <strong className="text-ink">Be flexible on dates.</strong> Shifting your departure by even one day routinely
              saves $100&ndash;300 on long-haul routes. Use the calendar view after clicking a deal &mdash; it shows prices
              across the whole month.
            </p>
            <p>
              <strong className="text-ink">Consider nearby airports.</strong> Flying out of EWR instead of JFK, or into
              Gatwick instead of Heathrow, can cut the fare meaningfully. The search compares all of them automatically.
            </p>
            <p>
              <strong className="text-ink">Book when you see a good price.</strong> Unlike hotels, flight prices almost
              never drop at the last minute on popular international routes. If a fare looks good for your dates, it
              usually only goes up from there.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 justify-center">
            <Link href="/flights" className="text-primary font-semibold hover:underline">Search flights &rarr;</Link>
            <span className="text-ink/30">|</span>
            <Link href="/destinations" className="text-primary font-semibold hover:underline">Destination guides &rarr;</Link>
            <span className="text-ink/30">|</span>
            <Link href="/hotels" className="text-primary font-semibold hover:underline">Find hotels &rarr;</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
