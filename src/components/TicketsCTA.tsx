import { FaTicketAlt, FaArrowRight } from 'react-icons/fa';
import { AFFILIATE_LINKS as L } from '@/data/affiliate-links';

type CityKey = 'paris' | 'dubai' | 'new-york' | 'tokyo' | 'thailand' | 'bali';

interface CityConfig {
  provider: string;
  providerHref: string;
  headline: string;
  picks: { name: string; tip: string }[];
  secondary?: { label: string; href: string; provider: string };
}

const CITY_CONFIG: Record<CityKey, CityConfig> = {
  paris: {
    provider: 'Tiqets',
    providerHref: L.tiqetsParis,
    headline: 'Book ahead or lose hours in line',
    picks: [
      { name: 'Louvre Museum', tip: 'Timed entry sells out days ahead in season — the ticket line alone can cost you two hours.' },
      { name: 'Eiffel Tower', tip: 'Summit access is the first to sell out. Stairs + elevator combos are the smart mid-price option.' },
      { name: 'Palace of Versailles', tip: 'Book the first morning slot — by noon the Hall of Mirrors is shoulder to shoulder.' },
    ],
    secondary: { label: 'Compare with the Go City Paris pass', href: L.gocity, provider: 'Go City' },
  },
  dubai: {
    provider: 'Tiqets',
    providerHref: L.tiqetsDubai,
    headline: 'Skip the line in the heat',
    picks: [
      { name: 'Burj Khalifa', tip: 'Sunset slots cost more and sell out first — the view is the same at 2pm for less money.' },
      { name: 'Museum of the Future', tip: 'The hardest ticket in Dubai — often booked out a week or more ahead.' },
      { name: 'Desert safari', tip: 'Book morning slots in summer; evening safaris include dinner but run very hot June–September.' },
    ],
    secondary: { label: 'Compare with the Go City Dubai pass', href: L.gocity, provider: 'Go City' },
  },
  'new-york': {
    provider: 'Tiqets',
    providerHref: L.tiqetsNyc,
    headline: 'NYC attractions worth booking ahead',
    picks: [
      { name: 'Empire State Building', tip: 'Express passes are worth it on weekends — regular lines can hit 90 minutes.' },
      { name: 'Statue of Liberty', tip: 'Pedestal and crown access sell out weeks ahead. Book the moment your dates are set.' },
      { name: 'The Met / MoMA', tip: 'Timed tickets let you walk past the ticket line — the Met line alone can take an hour.' },
    ],
    secondary: { label: 'Compare with the Go City New York pass', href: L.gocity, provider: 'Go City' },
  },
  tokyo: {
    provider: 'Tiqets',
    providerHref: L.tiqetsTokyo,
    headline: 'Tokyo tickets that sell out fast',
    picks: [
      { name: 'teamLab Planets', tip: 'The hottest ticket in Tokyo — weekend slots go weeks ahead. Weekday mornings are the move.' },
      { name: 'Tokyo Skytree', tip: 'Clear-day visibility is the gamble; book flexible tickets and pick your morning.' },
      { name: 'Shibuya Sky', tip: 'Sunset slots sell out first — one of the best skyline views in the world.' },
    ],
    secondary: { label: 'Browse Tokyo activities on Klook', href: L.klook, provider: 'Klook' },
  },
  thailand: {
    provider: 'Tiqets',
    providerHref: L.tiqetsBangkok,
    headline: 'Thailand tickets & day trips',
    picks: [
      { name: 'Grand Palace Bangkok', tip: 'Arrive at opening (8:30am) — by 10am the tour groups arrive and the heat peaks.' },
      { name: 'Phi Phi / island day trips', tip: 'Book speedboat tours with national-park fees included — cheaper ones add them at the pier.' },
      { name: 'Chiang Mai sanctuaries', tip: 'Only book no-riding ethical sanctuaries — the honest ones cost more and are worth it.' },
    ],
    secondary: { label: 'Browse Thailand tours on Klook', href: L.klook, provider: 'Klook' },
  },
  bali: {
    provider: 'Klook',
    providerHref: L.klook,
    headline: 'Bali tours & experiences',
    picks: [
      { name: 'Ubud day tours', tip: 'Rice terraces + temple circuits are the classic — private drivers beat big buses for flexibility.' },
      { name: 'Nusa Penida day trip', tip: 'Kelingking Beach is spectacular but the hike down is serious — honest fitness required.' },
      { name: 'Mount Batur sunrise trek', tip: 'A 2am pickup is brutal but the sunrise above the clouds is the real thing.' },
    ],
  },
};

export default function TicketsCTA({ city }: { city: CityKey }) {
  const c = CITY_CONFIG[city];
  if (!c) return null;
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="card overflow-hidden">
        <div className="bg-gradient-to-br from-ink to-ink/90 text-white px-6 md:px-8 py-6">
          <div className="flex items-center gap-3 mb-1">
            <FaTicketAlt className="text-accent text-xl" />
            <h2 className="font-display text-xl md:text-2xl font-semibold">Tickets &amp; attractions</h2>
          </div>
          <p className="text-white/70 text-sm">{c.headline}</p>
        </div>
        <div className="p-6 md:p-8">
          <ul className="space-y-4">
            {c.picks.map((p) => (
              <li key={p.name} className="flex gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                <div>
                  <p className="font-semibold text-ink">{p.name}</p>
                  <p className="text-sm text-ink/60 leading-relaxed">{p.tip}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href={c.providerHref}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="btn-primary inline-flex items-center justify-center gap-2"
            >
              Browse tickets on {c.provider} <FaArrowRight className="text-xs" />
            </a>
            {c.secondary && (
              <a
                href={c.secondary.href}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border-2 border-primary/30 text-primary font-semibold hover:border-primary transition-colors text-sm"
              >
                {c.secondary.label}
              </a>
            )}
          </div>
          <p className="text-xs text-ink/40 mt-4">
            Partner links — we may earn a commission at no cost to you. Instant mobile tickets, most with free cancellation.
          </p>
        </div>
      </div>
    </section>
  );
}
