import type { Metadata } from 'next';
import Link from 'next/link';
import { AFFILIATE_LINKS as L } from '@/data/affiliate-links';
import { FaPlane, FaHotel, FaCar, FaTaxi, FaTicketAlt, FaWifi, FaShieldAlt, FaSuitcase, FaArrowRight, FaUmbrellaBeach } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Travel Resources — Trusted Booking Tools & Services | GoTraveled',
  description: 'Every travel service we trust and use: flight deals, hotels, attraction tickets, eSIM data plans, airport transfers, car rentals, travel insurance, and flight compensation — in one place.',
  alternates: { canonical: 'https://gotraveled.com/resources' },
};

interface ResourceItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  href: string;
  cta: string;
  external?: boolean;
  note?: string;
}

const sections: { heading: string; intro: string; items: ResourceItem[] }[] = [
  {
    heading: 'Flights & stays',
    intro: 'The core booking tools — start every trip here.',
    items: [
      {
        icon: FaPlane,
        title: 'Flight search',
        description: 'Compare fares across hundreds of airlines and agencies in one search. Prices update in real time.',
        href: '/flights',
        cta: 'Search flights',
      },
      {
        icon: FaPlane,
        title: "Today's flight deals",
        description: 'Live low fares pulled hourly — real prices travelers actually paid recently, not marketing numbers.',
        href: '/deals',
        cta: 'See deals',
      },
      {
        icon: FaHotel,
        title: 'Hotels',
        description: 'Compare hotel prices worldwide with free-cancellation options on most properties.',
        href: '/hotels',
        cta: 'Find hotels',
      },
      {
        icon: FaCar,
        title: 'Car rentals',
        description: 'Compare rental prices across major and local agencies at airports and city locations worldwide.',
        href: '/cars',
        cta: 'Compare rentals',
      },
    ],
  },
  {
    heading: 'Tickets, tours & passes',
    intro: 'Skip the lines and book the experiences before they sell out.',
    items: [
      {
        icon: FaTicketAlt,
        title: 'Tiqets — attraction tickets',
        description: 'Skip-the-line tickets for museums, landmarks, and attractions worldwide — Louvre, Burj Khalifa, Vatican, Empire State. Instant mobile tickets, most with free cancellation.',
        href: L.tiqets,
        cta: 'Browse tickets',
        external: true,
      },
      {
        icon: FaTicketAlt,
        title: 'Go City — attraction passes',
        description: 'All-inclusive city passes covering dozens of attractions for one price in 25+ cities. Usually pays for itself in 2-3 attractions.',
        href: L.gocity,
        cta: 'See city passes',
        external: true,
      },
      {
        icon: FaUmbrellaBeach,
        title: 'Klook — tours & activities',
        description: 'The strongest tours catalog for Asia — day trips, food tours, rail passes, theme parks — plus solid coverage worldwide.',
        href: L.klook,
        cta: 'Explore activities',
        external: true,
      },
      {
        icon: FaUmbrellaBeach,
        title: 'Guided tour packages',
        description: 'Multi-day guided itineraries across India and international destinations, arranged by our travel specialists.',
        href: '/tours',
        cta: 'Browse tours',
      },
    ],
  },
  {
    heading: 'Staying connected',
    intro: 'eSIM data plans beat carrier roaming every single time — install before you fly.',
    items: [
      {
        icon: FaWifi,
        title: 'Yesim — best value',
        description: 'Cheapest per-GB pricing in most comparisons, generous 30-day validity, 150+ countries. Our value pick for most trips.',
        href: L.yesim,
        cta: 'Get Yesim',
        external: true,
        note: 'From ~$2.75/GB',
      },
      {
        icon: FaWifi,
        title: 'Airalo — biggest catalog',
        description: 'The original eSIM marketplace with country plans for 200+ destinations and a 130-country global plan. Best app experience.',
        href: L.airalo,
        cta: 'Get Airalo',
        external: true,
      },
      {
        icon: FaWifi,
        title: 'GigSky — best unlimited',
        description: 'Widest coverage including the Balkans and cruise ships, plus the most generous unlimited plans with 3.5GB/day at full speed.',
        href: L.gigsky,
        cta: 'Get GigSky',
        external: true,
      },
      {
        icon: FaWifi,
        title: 'Read the honest comparison',
        description: 'Yesim vs Airalo vs GigSky with real per-GB prices, coverage caveats, and which fits which trip.',
        href: '/blog/best-esim-international-travel',
        cta: 'Read comparison',
      },
    ],
  },
  {
    heading: 'Airport & city transfers',
    intro: 'A driver waiting with your name sign beats the taxi queue every time.',
    items: [
      {
        icon: FaTaxi,
        title: 'Airport transfers',
        description: 'Pre-booked private transfers with fixed prices — no surge pricing, no haggling, flight tracking included.',
        href: '/transfers',
        cta: 'Book transfers',
      },
      {
        icon: FaTaxi,
        title: 'Welcome Pickups',
        description: 'Premium airport pickup service with English-speaking drivers in 100+ cities — the driver doubles as a local introduction.',
        href: L.welcomePickups,
        cta: 'Book a pickup',
        external: true,
      },
    ],
  },
  {
    heading: 'Protection & compensation',
    intro: 'The unglamorous services that save trips and money when things go wrong.',
    items: [
      {
        icon: FaPlane,
        title: 'AirHelp — flight compensation',
        description: 'Delayed or cancelled flight in the last 3 years? You may be owed up to $650 under EU261 and similar laws. AirHelp handles the claim for a percentage — you pay nothing upfront.',
        href: L.airhelp,
        cta: 'Check your flight',
        external: true,
        note: 'No win, no fee',
      },
      {
        icon: FaShieldAlt,
        title: 'Travel insurance',
        description: 'Medical coverage, trip cancellation, lost luggage — compare policies sized to your trip in minutes.',
        href: '/insurance',
        cta: 'Compare policies',
      },
    ],
  },
  {
    heading: 'Gear',
    intro: 'Field-tested travel gear — every product reviewed against real use.',
    items: [
      {
        icon: FaSuitcase,
        title: 'Travel gear store',
        description: 'Curated best sellers across luggage, electronics, comfort, and outdoor gear — real review counts, honest picks.',
        href: '/store',
        cta: 'Browse gear',
      },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div className="bg-cream min-h-screen">
      <section className="bg-ink text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent font-semibold uppercase tracking-[0.2em] text-xs mb-4">Everything in one place</p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold mb-5 leading-tight">Travel resources we actually use</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Every booking tool, ticket service, and travel essential on this site — organized by what you are trying to do.
            We use these ourselves and link most of them through partner programs that keep this site free.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        {sections.map((section) => (
          <section key={section.heading}>
            <div className="mb-6">
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink">{section.heading}</h2>
              <p className="text-ink/60 mt-1">{section.intro}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <div className="card p-6 h-full flex flex-col group hover:border-primary/40 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <Icon className="text-primary text-lg" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-ink group-hover:text-primary transition-colors">{item.title}</h3>
                        {item.note && (
                          <span className="inline-block text-xs font-semibold text-accent bg-accent/10 rounded-full px-2.5 py-0.5 mt-1">{item.note}</span>
                        )}
                        <p className="text-sm text-ink/60 mt-2 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary">
                      {item.cta} <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                );
                return item.external ? (
                  <a key={item.title} href={item.href} target="_blank" rel="noopener noreferrer sponsored">{inner}</a>
                ) : (
                  <Link key={item.title} href={item.href}>{inner}</Link>
                );
              })}
            </div>
          </section>
        ))}

        <div className="border-t border-ink/10 pt-8 pb-4">
          <p className="text-sm text-ink/50 max-w-3xl leading-relaxed">
            Some links on this page are affiliate links — we earn a commission if you book through them, at no extra cost to you.
            It is how this site stays free. We only list services we would use ourselves; read the full{' '}
            <Link href="/affiliate-disclosure" className="text-primary hover:underline">affiliate disclosure</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
