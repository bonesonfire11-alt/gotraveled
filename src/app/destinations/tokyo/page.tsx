import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FaPlane, FaHotel, FaShieldAlt, FaSuitcase } from 'react-icons/fa';
import DealAlert from '@/components/DealAlert';
import TicketsCTA from '@/components/TicketsCTA';

export const metadata: Metadata = {
  title: 'Tokyo Travel Guide 2026 - Where to Stay, Costs, Itineraries & Tips | GoTraveled',
  description: 'The complete Tokyo travel guide: best neighborhoods to stay in, realistic daily budgets, 5-7 day itineraries, transit explained, etiquette essentials, and when to go.',
  keywords: 'Tokyo travel guide, Tokyo hotels, where to stay in Tokyo, Tokyo itinerary, Tokyo budget, Shinjuku, Shibuya, best time to visit Tokyo, JR Pass worth it',
};

const bookingUrl = 'https://sp.booking.com/searchresults.html?aid=338584&label=affnetTP_393530915594160&ss=Tokyo%2C+Japan&sb_price_type=total&from_sf=1';

export default function TokyoPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How many days do you need in Tokyo?',
        acceptedAnswer: { '@type': 'Answer', text: 'Five days covers Tokyo properly: the city is less a single city than a cluster of distinct cities, each worth half a day to a full day — Asakusa and Ueno, Shibuya and Harajuku, Shinjuku, and a day for either teamLab, a day trip to Nikko or Kamakura, or simply getting lost. A week never feels long enough.' },
      },
      {
        '@type': 'Question',
        name: 'Is the JR Pass still worth it in 2026?',
        acceptedAnswer: { '@type': 'Answer', text: 'For most travelers, no. After the price roughly doubled in 2023, a 7-day pass (around ¥50,000) only pays off if you make multiple long shinkansen trips in a week — a simple Tokyo-Kyoto round trip no longer breaks even. Buy individual tickets or regional passes instead. The exception: itineraries hitting three or more distant cities in seven days.' },
      },
      {
        '@type': 'Question',
        name: 'How much does a trip to Tokyo cost per day?',
        acceptedAnswer: { '@type': 'Answer', text: 'Less than its reputation. Budget travelers manage on $70-100 per day with business hotels and convenience-store-plus-casual dining. Mid-range is $150-250. Tokyo luxury starts around $400. The weak yen of recent years has made Japan genuinely good value — a excellent bowl of ramen still costs $7-10.' },
      },
      {
        '@type': 'Question',
        name: 'Do I need cash in Tokyo?',
        acceptedAnswer: { '@type': 'Answer', text: 'Less than before, but yes. Cards and IC cards (Suica) are now accepted almost everywhere in central Tokyo — convenience stores, department stores, most restaurants. But smaller restaurants, shrines and temples, market stalls, and older establishments still run on cash. Carry ¥10,000-20,000 and withdraw more at 7-Eleven ATMs, which accept foreign cards reliably.' },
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
          src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1920&q=80"
          alt="Tokyo city lights at night"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/30 to-ink/80"></div>
        <div className="absolute inset-0 flex items-end">
          <div className="container-custom pb-14 text-white">
            <p className="eyebrow !text-accent mb-4">Destination guide — Japan</p>
            <h1 className="text-4xl md:text-6xl font-semibold font-display mb-4 max-w-3xl">Tokyo, the city that never repeats itself</h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl font-light">
              Which neighborhood to base in, how the transit actually works, and why the world&apos;s biggest city is easier than it looks.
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
              <p className="font-semibold text-ink">Mar – May, Oct – Nov</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Airports</p>
              <p className="font-semibold text-ink">Haneda (HND) / Narita (NRT)</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Currency</p>
              <p className="font-semibold text-ink">Yen (JPY)</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Daily budget</p>
              <p className="font-semibold text-ink">$70 – $250+</p>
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
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Flights to Tokyo</p>
                <p className="text-sm text-ink/50">HND is closer to town</p>
              </div>
            </Link>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer sponsored" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaHotel className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Hotels in Tokyo</p>
                <p className="text-sm text-ink/50">Business to luxury</p>
              </div>
            </a>
            <Link href="/transfers" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaSuitcase className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Airport transfers</p>
                <p className="text-sm text-ink/50">Arrive stress-free</p>
              </div>
            </Link>
            <Link href="/flights#insurance" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaShieldAlt className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Travel insurance</p>
                <p className="text-sm text-ink/50">Non-negotiable in Japan</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 bg-white">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-semibold font-display mb-6">Why Tokyo works</h2>
          <p className="text-ink/70 mb-4 text-lg leading-relaxed">
            Tokyo is the largest city in human history — 37 million people in the metro area — and
            somehow one of the calmest, safest, cleanest, and easiest to navigate. Trains arrive on
            the minute. Convenience stores sell food you would happily pay restaurant prices for at
            home. You can leave a laptop on a cafe table and it will be there when you come back.
          </p>
          <p className="text-ink/70 mb-10 leading-relaxed">
            The mental shift that unlocks the city: Tokyo is not one city but a necklace of distinct
            centers — Shinjuku, Shibuya, Asakusa, Ueno, Ginza, Harajuku — each with its own personality
            and each worth a half or full day. Plan neighborhood by neighborhood, not sight by sight,
            and the overwhelming becomes obvious.
          </p>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">Where to stay: the four that matter</h2>
          <div className="space-y-8">
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Shinjuku — the best base for first-timers</h3>
              <p className="text-ink/70 leading-relaxed">
                Tokyo&apos;s great crossroads: the world&apos;s busiest train station connects you everywhere,
                the neon canyons of Kabukicho and the lantern-lit alleys of Omoide Yokocho are at your
                door, and every budget is covered — from $60 business hotels to the Park Hyatt. Loud,
                dense, endlessly alive. First time in Tokyo? Stay here.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Shibuya — younger and trendier</h3>
              <p className="text-ink/70 leading-relaxed">
                Home of the famous scramble crossing, better shopping for anyone under 40, and the
                city&apos;s best concentration of casual restaurants and bars. Slightly more expensive
                than Shinjuku, slightly less convenient for day trips. Choose it if nightlife and
                fashion matter more than transit math.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Asakusa — old Tokyo, real value</h3>
              <p className="text-ink/70 leading-relaxed">
                The historic temple district around Senso-ji. Quieter, cheaper (good hotels from $50),
                and atmospheric in a way the neon districts are not — rickshaws, traditional shops,
                evening lantern light. The trade-off: it is on the wrong side of the city for the
                western neighborhoods, and nightlife is limited. Wonderful for a slower trip.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Ginza / Tokyo Station — refined and central</h3>
              <p className="text-ink/70 leading-relaxed">
                The polished end of town — flagship stores, impeccable restaurants, quiet evenings.
                The killer feature is transport logic: Tokyo Station is the shinkansen hub, so
                Kyoto-bound mornings become painless. Hotels skew upscale ($150-400); the neighborhood
                sleeps early.
              </p>
            </div>
          </div>

          <div className="my-12 bg-sand rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-semibold font-display mb-2">Compare Tokyo hotels</h3>
              <p className="text-ink/60 text-[15px]">
                Japanese business hotels are the world&apos;s best-value accommodation — small rooms, immaculate everything, often $60-90 even in central Tokyo.
              </p>
            </div>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer sponsored" className="btn-primary whitespace-nowrap">
              See hotel prices
            </a>
          </div>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">What&apos;s actually worth doing</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">1. Senso-ji at dawn, then Nakamise after</h3>
              <p className="text-ink/70 leading-relaxed">
                Tokyo&apos;s oldest temple is open 24 hours — go before 7am and you will share the
                great lantern gates with almost no one. Then watch the Nakamise shopping street come
                to life. This is the single best morning in the city, and it costs nothing.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">2. Shibuya crossing from the Starbucks above — then dive in</h3>
              <p className="text-ink/70 leading-relaxed">
                Up to 3,000 people cross at once. Watch one cycle from the second-floor window seats,
                then go down and become part of it — the two experiences are completely different.
                Free both ways. Best after dark when the screens light up.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">3. teamLab digital art museums</h3>
              <p className="text-ink/70 leading-relaxed">
                Immersive digital art on a scale that does not exist anywhere else — walking barefoot
                through knee-deep water as projections of koi scatter around you. Tickets (around ¥3,800)
                sell out days in advance; book the moment your dates are firm. Plan two hours inside.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">4. Harajuku&apos;s two faces</h3>
              <p className="text-ink/70 leading-relaxed">
                Takeshita Street is teenage candy-colored chaos — walk it once for the spectacle, then
                escape ten minutes on foot to the forested serenity of Meiji Shrine, Tokyo&apos;s great
                spiritual center. The contrast in a single afternoon is Tokyo in miniature.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">5. Eat at a depachika — the secret food institution</h3>
              <p className="text-ink/70 leading-relaxed">
                Department-store basement food halls are among the great food experiences of Japan:
                dozens of immaculate counters selling everything from perfect sushi sets to French
                pastry. Go after 6pm when prices drop 20-30%, then picnic in a nearby park. This is
                how you eat extraordinarily for $10.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">6. A day trip that fits your taste</h3>
              <p className="text-ink/70 leading-relaxed">
                Kamakura (great Buddha, surf-town feel, one hour), Nikko (lavish mountain shrines, two
                hours), or Hakone (hot springs and Fuji views, 90 minutes). Each is an easy train ride
                and a completely different Japan. Pick one; trying to do all three in a Tokyo stay
                is how trips become commutes.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">What Tokyo actually costs</h2>
          <p className="text-ink/70 mb-6 leading-relaxed">
            Tokyo&apos;s expensive reputation is decades out of date. Realistic 2026 per-person, per-day
            figures excluding flights:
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
                  <td className="py-4 pr-4">$70 – 100</td>
                  <td className="py-4">Business hotel or hostel, konbini and ramen meals, free attractions</td>
                </tr>
                <tr className="border-b border-ink/5">
                  <td className="py-4 pr-4 font-semibold text-ink">Mid-range</td>
                  <td className="py-4 pr-4">$150 – 250</td>
                  <td className="py-4">Central 3-4 star hotel, restaurant meals, paid attractions, day trip</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-semibold text-ink">Luxury</td>
                  <td className="py-4 pr-4">$400+</td>
                  <td className="py-4">Five-star hotel, omakase dinners, private experiences</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-ink/70 mt-6 leading-relaxed">
            Anchor prices: a bowl of excellent ramen is ¥900-1,300 ($6-9), a convenience-store onigiri
            $1, a metro ride $1.50-2.50, a business hotel room $60-90. The expensive things are
            predictable: omakase sushi ($80-200), taxi rides (use them sparingly — trains are better),
            and last-minute hotel bookings during cherry blossom season, when prices can double.
          </p>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">A realistic 5-day itinerary</h2>
          <div className="space-y-4">
            {[
              ['Day 1', 'Old Tokyo', 'Senso-ji at dawn, Nakamise, Ueno Park and a museum, evening izakaya dinner under the train tracks.'],
              ['Day 2', 'The west side', 'Meiji Shrine, Takeshita Street, Shibuya crossing at dusk, dinner in Shibuya backstreets.'],
              ['Day 3', 'Shinjuku', 'Metropolitan Government Building free observation deck, Omoide Yokocho lanterns, Kabukicho neon, Golden Gai for a nightcap.'],
              ['Day 4', 'Choose your Japan', 'Day trip: Kamakura for temples-and-sea, Nikko for mountain grandeur, or Hakone for Fuji and hot springs.'],
              ['Day 5', 'Ginza and the east', 'Tsukiji outer market breakfast, Ginza and a depachika lunch, teamLab in the evening — then one last walk.'],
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
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Transit:</strong> add a Suica card to your phone wallet before you land (or buy a Welcome Suica at the airport) — it works on every train, metro, bus, and convenience store in the country. Google Maps transit directions are flawless here, down to which car to board.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Etiquette:</strong> quiet on trains (phones silent, no calls), no eating while walking in most areas, no tipping anywhere — it can genuinely cause offense. Trash cans are rare; carry a small bag and dispose of waste at your hotel or convenience stores.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Connectivity:</strong> eSIMs are the smart move — buy a data eSIM before departure and you are online on landing. Free wifi is widespread but patchy when you need it most: underground in stations.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Language:</strong> English signage is excellent in transit but spoken English is limited outside hotels. Google Translate&apos;s camera mode handles menus; a few words (arigatou, sumimasen) are warmly received. Restaurants often have plastic food models or picture menus — pointing is normal.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Last trains:</strong> trains stop around midnight-12:30am. Miss the last one from a night out and it is a long wait or an expensive taxi — check your line&apos;s last departure before the evening starts.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Seasons:</strong> cherry blossom (late March-early April) is beautiful but crowded and expensive — book months ahead or accept it as a bonus rather than a plan. November&apos;s autumn colors are nearly as beautiful with half the crowds.</span></li>
          </ul>

          {/* Store cross-link */}
          <div className="mt-12 bg-sand rounded-2xl p-8">
            <h3 className="text-xl font-semibold font-display mb-2">Packing for Tokyo?</h3>
            <p className="text-ink/60 text-[15px] mb-5">
              Slip-on shoes (you will remove them constantly), a compact umbrella, and a small daypack for
              convenience-store picnics. Japan uses the same plugs as the US but check your voltage on three-pin devices. More tested picks in our store.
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
          <TicketsCTA city="tokyo" />
          <DealAlert destination="Tokyo" />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-ink text-white">
        <div className="container-custom text-center max-w-2xl">
          <p className="eyebrow !text-accent mb-4">Start planning</p>
          <h2 className="text-3xl md:text-4xl font-semibold font-display mb-4">Ready to explore Tokyo?</h2>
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
