import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FaPlane, FaHotel, FaShieldAlt, FaSuitcase } from 'react-icons/fa';
import DealAlert from '@/components/DealAlert';
import TicketsCTA from '@/components/TicketsCTA';

export const metadata: Metadata = {
  title: 'New York Travel Guide 2026 - Where to Stay, Costs, Itineraries & Tips | GoTraveled',
  description: 'The complete New York City travel guide: best neighborhoods to stay in, realistic daily budgets, 4-5 day itineraries, which observation deck to pick, subway basics, and when to go.',
  keywords: 'New York travel guide, NYC hotels, where to stay in New York, NYC itinerary, New York budget, Times Square, best time to visit New York',
};

const bookingUrl = 'https://sp.booking.com/searchresults.html?aid=338584&label=affnetTP_393530915594160&ss=New+York%2C+United+States&sb_price_type=total&from_sf=1';

export default function NewYorkPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How many days do you need in New York?',
        acceptedAnswer: { '@type': 'Answer', text: 'Four to five days covers the essentials without sprinting: one for Midtown icons, one for Lower Manhattan and the Statue of Liberty, one for Central Park and museums, and one for a neighborhood day in Brooklyn or the Village. You will leave things undone — everyone does, and it is the best reason to return.' },
      },
      {
        '@type': 'Question',
        name: 'Which observation deck is best in New York?',
        acceptedAnswer: { '@type': 'Answer', text: 'Pick exactly one. Top of the Rock is the classic choice because its view includes the Empire State Building itself. Summit One Vanderbilt is the most spectacular experience — mirrored rooms and glass floors. Edge at Hudson Yards has the outdoor glass-floor thrill. Empire State is the icon but ironically its view lacks the most famous building in the skyline: itself.' },
      },
      {
        '@type': 'Question',
        name: 'How much does a trip to New York cost per day?',
        acceptedAnswer: { '@type': 'Answer', text: 'New York is genuinely expensive. Budget travelers manage on $150-200 per day with a budget hotel outside Manhattan and slice-and-deli eating. Mid-range is $300-400 with a decent Manhattan hotel. Luxury starts at $600. The hotel is always the biggest line item — Sunday nights and January are dramatically cheaper.' },
      },
      {
        '@type': 'Question',
        name: 'Is New York safe for tourists?',
        acceptedAnswer: { '@type': 'Answer', text: 'Yes — New York is statistically one of the safest large cities in America, and tourist areas are heavily trafficked at all hours. Use normal big-city awareness: keep phones secure in crowds, ignore anyone aggressive in Times Square costumed characters or CD sellers, and stick to lively streets late at night. The subway is safe; ride the middle cars at night.' },
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero Section */}
      <section className="relative h-[520px]">
        <Image
          src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1920&q=80"
          alt="Manhattan skyline"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/30 to-ink/80"></div>
        <div className="absolute inset-0 flex items-end">
          <div className="container-custom pb-14 text-white">
            <p className="eyebrow !text-accent mb-4">Destination guide — United States</p>
            <h1 className="text-4xl md:text-6xl font-semibold font-display mb-4 max-w-3xl">New York, at full volume</h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl font-light">
              Where to base, how to handle the costs, and how to do the icons right — plus the city beyond them.
            </p>
          </div>
        </div>
      </section>

      {/* Quick facts */}
      <section className="bg-white border-b border-ink/5">
        <div className="container-custom py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Best months</p>
              <p className="font-semibold text-ink">Apr – June, Sept – Nov</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Airports</p>
              <p className="font-semibold text-ink">JFK / EWR / LGA</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Currency</p>
              <p className="font-semibold text-ink">US Dollar (USD)</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Daily budget</p>
              <p className="font-semibold text-ink">$150 – $400+</p>
            </div>
          </div>
        </div>
      </section>

      {/* Plan your trip strip */}
      <section className="bg-cream py-10 border-b border-ink/5">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/flights" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaPlane className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Flights to New York</p>
                <p className="text-sm text-ink/50">Three airports compared</p>
              </div>
            </Link>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer sponsored" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaHotel className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Hotels in NYC</p>
                <p className="text-sm text-ink/50">All five boroughs</p>
              </div>
            </a>
            <Link href="/transfers" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaSuitcase className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Airport transfers</p>
                <p className="text-sm text-ink/50">Skip the taxi line</p>
              </div>
            </Link>
            <Link href="/flights#insurance" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaShieldAlt className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Travel insurance</p>
                <p className="text-sm text-ink/50">US healthcare is costly</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 bg-white">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-semibold font-display mb-6">The city that over-delivers</h2>
          <p className="text-ink/70 mb-4 text-lg leading-relaxed">
            New York is the rare destination that exceeds its own mythology. The skyline really is
            that vertical. The energy really is that relentless. Pizza really is a valid food group.
            It is also genuinely expensive, genuinely loud, and genuinely exhausting — this is a city
            you experience at full intensity, then recover from.
          </p>
          <p className="text-ink/70 mb-10 leading-relaxed">
            The mistake most visitors make is confusing Manhattan with New York and Times Square with
            Manhattan. The icons are worth doing — but the city&apos;s soul lives in its neighborhoods:
            a dumpling crawl through Flushing, a sunset on the Brooklyn Heights promenade, a lazy
            Sunday in the West Village. This guide does both.
          </p>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">Where to stay: the honest trade-offs</h2>
          <div className="space-y-8">
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Midtown — convenient, characterless</h3>
              <p className="text-ink/70 leading-relaxed">
                Walking distance to Times Square, Broadway, Bryant Park, and every train line — the
                practical choice for a first short trip. The downside: it empties of actual New Yorkers
                after dark and the restaurants nearest the big sights are the worst value in the city.
                Hotels $200-350. Fine for 2-3 nights; the city has better versions of itself.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Chelsea / Greenwich Village — the New York you imagined</h3>
              <p className="text-ink/70 leading-relaxed">
                Brownstones, independent restaurants, the High Line, the Whitney, jazz bars that have
                run since the 1950s. This is the most liveable version of Manhattan — central, beautiful,
                and genuinely local. Hotels are boutique-priced ($250-400) and rooms run small everywhere
                in the city, so adjust expectations accordingly.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Williamsburg, Brooklyn — younger, better value</h3>
              <p className="text-ink/70 leading-relaxed">
                Across the East River with skyline views Manhattan hotels charge hundreds extra for.
                Excellent restaurants and bars at lower prices, a real neighborhood feel, and the L
                train gets you to Union Square in minutes. The honest trade: commuting adds up on a
                sight-heavy itinerary. Ideal for return visitors or trips over four days.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Long Island City, Queens — the budget play</h3>
              <p className="text-ink/70 leading-relaxed">
                One subway stop from Midtown across the river, with modern hotels at $120-200 —
                often half the Manhattan rate for a newer room. There is no neighborhood charm to
                speak of, but as a sleeping base for a packed itinerary the math is hard to argue with.
              </p>
            </div>
          </div>

          <div className="my-12 bg-sand rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-semibold font-display mb-2">Compare NYC hotels</h3>
              <p className="text-ink/60 text-[15px]">
                Sunday nights are consistently the cheapest of the week, and January-February rates run 30-40% below fall — check before assuming the budget is impossible.
              </p>
            </div>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer sponsored" className="btn-primary whitespace-nowrap">
              See hotel prices
            </a>
          </div>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">What&apos;s actually worth doing</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">1. Walk the Brooklyn Bridge at sunrise, walk back at sunset</h3>
              <p className="text-ink/70 leading-relaxed">
                The 25-minute walk is the best free experience in New York. Sunrise means sharing it
                with joggers instead of thousands; sunset means the skyline lighting up ahead of you
                (walk toward Manhattan). Do not stop mid-lane for photos — the bike lane is a
                genuine hazard and locals will let you know.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">2. Pick ONE observation deck</h3>
              <p className="text-ink/70 leading-relaxed">
                They cost $40-50 each and the marginal value of a second is near zero. The honest
                ranking: Summit One Vanderbilt for the spectacle, Top of the Rock for the classic
                skyline composition (it frames the Empire State Building itself), Edge for the
                glass-floor thrill. Book sunset slots days ahead — they sell out first.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">3. The Staten Island Ferry — the free Statue of Liberty view</h3>
              <p className="text-ink/70 leading-relaxed">
                The commuter ferry runs 24/7, costs nothing, and passes close enough to the Statue of
                Liberty for excellent photos. The round trip takes about an hour. If you want to
                actually stand on Liberty Island, book crown or pedestal access weeks ahead — walk-up
                tickets rarely exist in season.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">4. Central Park, properly</h3>
              <p className="text-ink/70 leading-relaxed">
                Do not just dip in at the south end with the crowds. Enter at 72nd Street, rent a
                bike or walk north through the Ramble — a genuine forest in mid-Manhattan — to the
                reservoir and the Great Lawn. Two hours of the best free urban park on earth. The
                Met museum is right there on the east edge when you are done.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">5. The Met or MoMA — but not both in one day</h3>
              <p className="text-ink/70 leading-relaxed">
                Museum fatigue is real, and these are two of the world&apos;s largest collections. The Met
                is the encyclopedia (Egyptian temple to Rembrandt — pay-what-you-wish for NY residents
                only; visitors pay full price, around $30). MoMA is the modern canon (Starry Night,
                Campbell&apos;s Soup, a sculpture garden). Pick the one that matches your taste and
                give it a real half day.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">6. Times Square — for twenty minutes, at night</h3>
              <p className="text-ink/70 leading-relaxed">
                You should see it — it is genuinely dazzling after dark. You should also know it is a
                twenty-minute spectacle, not a destination. Walk through, look up, take the photo,
                ignore the costumed characters and CD hawkers, and leave to eat literally anywhere else.
                The restaurants in the square are the worst value in America.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">What New York actually costs</h2>
          <p className="text-ink/70 mb-6 leading-relaxed">
            New York is one of America&apos;s most expensive cities — but locals know the workarounds.
            Realistic 2026 per-person, per-day figures excluding flights:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-ink/10">
                  <th className="py-3 pr-4 font-semibold text-ink text-sm uppercase tracking-wider">Style</th>
                  <th className="py-3 pr-4 font-semibold text-ink text-sm uppercase tracking-wider">Per day</th>
                  <th className="py-3 font-semibold text-ink text-sm uppercase tracking-wider">What you get</th>
                </tr>
              </thead>
              <tbody className="text-ink/70">
                <tr className="border-b border-ink/5">
                  <td className="py-4 pr-4 font-semibold text-ink">Budget</td>
                  <td className="py-4 pr-4">$150 – 200</td>
                  <td className="py-4">LIC/Queens hotel, pizza-and-deli eating, free attractions, subway</td>
                </tr>
                <tr className="border-b border-ink/5">
                  <td className="py-4 pr-4 font-semibold text-ink">Mid-range</td>
                  <td className="py-4 pr-4">$300 – 400</td>
                  <td className="py-4">Manhattan 3-4 star, proper restaurants, museums, a Broadway show</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-semibold text-ink">Luxury</td>
                  <td className="py-4 pr-4">$600+</td>
                  <td className="py-4">Five-star hotel, fine dining, premium everything</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-ink/70 mt-6 leading-relaxed">
            Anchor prices: a subway ride is $2.90 (tap your phone — no MetroCard needed anymore), a
            classic slice $3-5, a sit-down restaurant main $25-40, a cocktail $16-20. Remember that
            displayed prices exclude tax, and tipping 18-20% is genuinely expected at sit-down
            restaurants — budget an honest 25-30% on top of menu prices. Broadway tickets run $50-250;
            same-day TKTS booths and rush tickets cut that dramatically.
          </p>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">A realistic 4-day itinerary</h2>
          <div className="space-y-4">
            {[
              ['Day 1', 'Midtown icons', 'Summit or Top of the Rock (pre-booked), Bryant Park, Grand Central, Fifth Avenue, Times Square after dark.'],
              ['Day 2', 'Downtown', 'Staten Island Ferry round trip, 9/11 Memorial, Wall Street, walk the Brooklyn Bridge toward Manhattan at sunset.'],
              ['Day 3', 'Park and museums', 'Central Park properly (72nd St entrance), the Met or MoMA, evening in the Village or a Broadway show.'],
              ['Day 4', 'The real city', 'High Line to Hudson Yards, Chelsea Market lunch, West Village wander — or the Williamsburg version if you are Brooklyn-based.'],
            ].map(([days, place, desc]) => (
              <div key={days} className="flex gap-5 items-start">
                <div className="w-20 shrink-0 pt-1">
                  <span className="text-xs font-semibold uppercase tracking-widest text-accent">{days}</span>
                </div>
                <div>
                  <p className="font-semibold text-ink">{place}</p>
                  <p className="text-ink/60 text-[15px] leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">Practical tips that matter</h2>
          <ul className="space-y-3 text-ink/70">
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Subway:</strong> the fastest way anywhere in Manhattan — tap any contactless card or phone at the turnstile (OMNY). $2.90 per ride, free transfers. Download an offline map; service patterns change on weekends and late nights.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Airports:</strong> JFK — AirTrain to the subway or LIRR is the value move ($8-12, an hour-ish); yellow cabs have a flat fare to Manhattan ($70 plus tolls/tip). Newark — NJ Transit train is fastest. LaGuardia — closest but no rail; buses to the subway or a $30-50 cab. Never take a ride from anyone who approaches you inside the terminal — use the official taxi line or app pickup zones.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Tipping:</strong> 18-20% at restaurants, $1-2 per drink at bars, a few dollars daily for hotel housekeeping. It is not optional in practice — service workers depend on it.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Walking:</strong> you will walk 10-15 miles a day without noticing — the city is a grid and distances deceive. Comfortable broken-in shoes are the single most important packing decision.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Scams:</strong> ignore costumed characters in Times Square (photos are never free), CD-handing &quot;artists&quot;, and the fake monks near Central Park — all are practiced hustles. Real New Yorkers walk fast and do not approach tourists with offers.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Water:</strong> tap water is famously excellent (it comes from Catskill reservoirs) — bring a refillable bottle.</span></li>
          </ul>

          {/* Store cross-link */}
          <div className="mt-12 bg-sand rounded-2xl p-8">
            <h3 className="text-xl font-semibold font-display mb-2">Packing for New York?</h3>
            <p className="text-ink/60 text-[15px] mb-5">
              Broken-in walking shoes, a secure crossbody bag, and layers — the city swings 10°C between
              sun and shade in shoulder seasons. More tested picks in our travel store.
            </p>
            <Link href="/store" className="text-primary font-semibold text-sm hover:underline">
              Browse the travel gear store →
            </Link>
          </div>

          {/* FAQ */}
          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">Common questions</h2>
          <div className="space-y-6">
            {faqSchema.mainEntity.map((q) => (
              <div key={q.name}>
                <h3 className="text-lg font-semibold text-ink mb-2">{q.name}</h3>
                <p className="text-ink/70 leading-relaxed">{q.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

            {/* Deal alert capture */}
      <section className="py-12 bg-gradient-accent text-white">
        <div className="container-custom max-w-2xl">
          <TicketsCTA city="new-york" />
          <DealAlert destination="New York" />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-ink text-white">
        <div className="container-custom text-center max-w-2xl">
          <p className="eyebrow !text-accent mb-4">Start planning</p>
          <h2 className="text-3xl md:text-4xl font-semibold font-display mb-4">Ready to explore New York?</h2>
          <p className="text-white/60 mb-8 font-light">Compare flights and hotels in one place — or let a travel specialist build the itinerary for you.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/flights" className="bg-white text-ink px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-colors">
              Search flights
            </Link>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer sponsored" className="bg-white/10 border border-white/25 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-colors">
              Compare hotels
            </a>
            <a href="tel:+18449667866" className="bg-white/10 border border-white/25 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-colors">
              Call a specialist
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
