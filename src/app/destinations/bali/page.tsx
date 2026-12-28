import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FaPlane, FaHotel, FaShieldAlt, FaSuitcase } from 'react-icons/fa';
import DealAlert from '@/components/DealAlert';
import TicketsCTA from '@/components/TicketsCTA';

export const metadata: Metadata = {
  title: 'Bali Travel Guide 2026 - Where to Stay, Costs, Itineraries & Tips | GoTraveled',
  description: 'The complete Bali travel guide: best areas to stay (Ubud, Seminyak, Canggu, Uluwatu), realistic daily budgets, 3-7 day itineraries, temple etiquette, and when to go.',
  keywords: 'Bali travel guide, Bali hotels, where to stay in Bali, Bali itinerary, Bali budget, Ubud, Seminyak, Canggu, Uluwatu, best time to visit Bali',
};

const bookingUrl = 'https://sp.booking.com/searchresults.html?aid=338584&label=affnetTP_393530915594160&ss=Bali%2C+Indonesia&sb_price_type=total&from_sf=1';

export default function BaliPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How many days do you need in Bali?',
        acceptedAnswer: { '@type': 'Answer', text: 'Five to seven days is the sweet spot: two or three nights in Ubud for culture and rice terraces, then three or four nights on the coast in Seminyak, Canggu, or Uluwatu. Three days covers the highlights but feels rushed; ten days lets you add the Nusa islands or the north coast.' },
      },
      {
        '@type': 'Question',
        name: 'What is the best month to visit Bali?',
        acceptedAnswer: { '@type': 'Answer', text: 'May, June, and September offer the best combination of dry weather, smaller crowds, and lower hotel prices. July and August have perfect weather but peak crowds and peak prices. The wet season (November to March) brings short heavy downpours but also the lowest prices of the year.' },
      },
      {
        '@type': 'Question',
        name: 'How much does a trip to Bali cost per day?',
        acceptedAnswer: { '@type': 'Answer', text: 'Budget travelers can manage on $40-60 per day including a guesthouse, local food, and scooter rental. Mid-range travelers spending $100-150 per day get boutique hotels, restaurant meals, and private drivers. Luxury in Bali starts around $250 per day — far less than equivalent quality in Europe or the Maldives.' },
      },
      {
        '@type': 'Question',
        name: 'Is Bali safe for tourists?',
        acceptedAnswer: { '@type': 'Answer', text: 'Bali is generally very safe, with low violent crime. The real risks are practical ones: scooter accidents (the number one cause of tourist injuries), strong ocean currents at some beaches, and petty theft in crowded areas. Wear a helmet, check surf conditions, and use hotel safes.' },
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
          src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1920&q=80"
          alt="Bali rice terraces at golden hour"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/30 to-ink/80"></div>
        <div className="absolute inset-0 flex items-end">
          <div className="container-custom pb-14 text-white">
            <p className="eyebrow !text-accent mb-4">Destination guide — Indonesia</p>
            <h1 className="text-4xl md:text-6xl font-semibold font-display mb-4 max-w-3xl">Bali, honestly and completely</h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl font-light">
              Where to stay, what it really costs, and how to plan it — from someone who knows the island beyond the Instagram swings.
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
              <p className="font-semibold text-ink">May – September</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Airport</p>
              <p className="font-semibold text-ink">Denpasar (DPS)</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Currency</p>
              <p className="font-semibold text-ink">Rupiah (IDR)</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Daily budget</p>
              <p className="font-semibold text-ink">$40 – $150+</p>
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
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Flights to Bali</p>
                <p className="text-sm text-ink/50">Compare fares to DPS</p>
              </div>
            </Link>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer sponsored" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaHotel className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Hotels in Bali</p>
                <p className="text-sm text-ink/50">Guesthouses to resorts</p>
              </div>
            </a>
            <Link href="/tours" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaSuitcase className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Tours &amp; trips</p>
                <p className="text-sm text-ink/50">Planned itineraries</p>
              </div>
            </Link>
            <Link href="/flights#insurance" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaShieldAlt className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Travel insurance</p>
                <p className="text-sm text-ink/50">Essential for scooters</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 bg-white">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-semibold font-display mb-6">Why Bali still earns the hype</h2>
          <p className="text-ink/70 mb-4 text-lg leading-relaxed">
            Bali is one of the few places on earth where a $25-a-night guesthouse can sit ten minutes
            from a $2,000-a-night clifftop resort — and both guests end up watching the same sunset.
            The island packs active volcanoes, UNESCO-listed rice terraces, world-class surf breaks,
            and one of the most distinctive Hindu cultures in Asia into an island you can drive across
            in four hours.
          </p>
          <p className="text-ink/70 mb-10 leading-relaxed">
            It is also more complicated than the Instagram version. Traffic in the south can be brutal,
            some beaches have dangerous currents, and the famous spots get genuinely crowded in August.
            This guide covers what is actually worth your time, where to base yourself depending on the
            trip you want, and what things really cost in 2026.
          </p>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">Where to stay: the four areas that matter</h2>
          <div className="space-y-8">
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Ubud — culture, jungle, and rice terraces</h3>
              <p className="text-ink/70 leading-relaxed">
                The cultural heart of the island, an hour north of the airport. Come here for the
                Tegalalang rice terraces at sunrise, the Sacred Monkey Forest, yoga studios, and some
                of the best-value boutique hotels in Asia — jungle-view rooms with private pools regularly
                run $60-120 a night. Nights are quiet; this is not a party town. Two or three nights is
                right for most trips.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Seminyak — upscale beach life</h3>
              <p className="text-ink/70 leading-relaxed">
                Bali&apos;s polished beach strip: beach clubs like Potato Head and Ku De Ta, serious
                restaurants, and boutiques. The beach itself is wide and good for sunset walks but the
                surf is often too rough for casual swimming. Best for couples and anyone who wants
                comfort without isolation. Mid-range hotels run $80-150.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Canggu — surf and digital nomads</h3>
              <p className="text-ink/70 leading-relaxed">
                A sprawling surf town turned remote-work capital. Great cafes, consistent beach-break
                surf for beginners and intermediates, and a younger crowd. The downside: the traffic
                on the shortcut roads has become genuinely bad, and construction is constant. Stay near
                Batu Bolong or Berawa if you want walkability.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Uluwatu — cliffs and the best beaches</h3>
              <p className="text-ink/70 leading-relaxed">
                The Bukit peninsula at the southern tip has Bali&apos;s most dramatic scenery: white
                limestone cliffs above turquoise water, the island&apos;s best surf breaks, and beaches
                like Padang Padang and Bingin that actually look like the photos. It is spread out, so
                you will need a scooter or driver. The clifftop sunset bars here beat anything in Seminyak.
              </p>
            </div>
          </div>

          <div className="my-12 bg-sand rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-semibold font-display mb-2">Compare Bali hotels</h3>
              <p className="text-ink/60 text-[15px]">
                Prices swing 40% between seasons — check live rates for your dates before you lock in flights.
              </p>
            </div>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer sponsored" className="btn-primary whitespace-nowrap">
              See hotel prices
            </a>
          </div>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">The things actually worth doing</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">1. Tegalalang Rice Terraces at sunrise</h3>
              <p className="text-ink/70 leading-relaxed">
                Arrive before 7am and you share the terraces with farmers instead of tour groups. The
                light is better, the heat is manageable, and the entrance fee is about $3. Skip the
                overpriced jungle swings unless the photo genuinely matters to you.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">2. Uluwatu Temple and the Kecak fire dance</h3>
              <p className="text-ink/70 leading-relaxed">
                A clifftop temple 70 meters above the surf, with a sunset fire-dance performance that
                is touristy but genuinely memorable. Book the dance ticket on arrival, hold onto your
                sunglasses — the monkeys here are professional thieves — and dress modestly (sarongs
                are provided free at the entrance).
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">3. Mount Batur sunrise trek</h3>
              <p className="text-ink/70 leading-relaxed">
                A 2am pickup, a two-hour climb by flashlight, and sunrise above a volcanic crater lake.
                It is crowded — hundreds of people do this every morning — but the view over Lake Batur
                with Lombok&apos;s Mount Rinjani in the distance earns it. Expect to pay $30-50 with a
                guide, which is mandatory in practice.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">4. A day trip to Nusa Penida</h3>
              <p className="text-ink/70 leading-relaxed">
                The famous T-rex-shaped cliff at Kelingking Beach is 45 minutes by fast boat from
                Sanur. The island is rougher than Bali — bad roads, basic infrastructure — but the
                coastal scenery is the most dramatic in the region. Go with a driver arranged in advance;
                do not attempt Penida&apos;s roads on a rental scooter unless you are genuinely experienced.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">5. Tirta Empul water temple</h3>
              <p className="text-ink/70 leading-relaxed">
                Balinese Hindus come to this 10th-century temple near Ubud to purify themselves in holy
                spring water — and respectful visitors can join the ritual. It is one of the few
                genuinely participatory cultural experiences open to tourists. Bring a change of clothes
                and a temple sarong.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">6. Learn to surf in Canggu or Kuta</h3>
              <p className="text-ink/70 leading-relaxed">
                Bali is one of the cheapest places in the world to learn surfing — a two-hour private
                lesson runs $25-35 including board and rashguard. The beach breaks at Batu Bolong
                (Canggu) and Kuta are forgiving sandy-bottomed waves ideal for first-timers.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">What Bali actually costs</h2>
          <p className="text-ink/70 mb-6 leading-relaxed">
            Bali rewards every budget, but the spread is enormous. These are realistic 2026 per-person,
            per-day figures excluding flights:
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
                  <td className="py-4 pr-4 font-semibold text-ink">Backpacker</td>
                  <td className="py-4 pr-4">$40 – 60</td>
                  <td className="py-4">Guesthouse room, warung (local) meals, scooter rental, one paid activity</td>
                </tr>
                <tr className="border-b border-ink/5">
                  <td className="py-4 pr-4 font-semibold text-ink">Mid-range</td>
                  <td className="py-4 pr-4">$100 – 150</td>
                  <td className="py-4">Boutique hotel with pool, restaurant meals, private driver for day trips</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-semibold text-ink">Luxury</td>
                  <td className="py-4 pr-4">$250+</td>
                  <td className="py-4">Private-pool villa or clifftop resort, fine dining, spa treatments</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-ink/70 mt-6 leading-relaxed">
            A few anchor prices: a plate of nasi goreng at a local warung costs $2-3, a restaurant
            dinner for two in Seminyak runs $30-50, a full-day private driver costs $35-45, and a
            one-hour Balinese massage is $8-15 at a local spa. Beer is cheap ($2-3); imported wine is
            shockingly expensive due to taxes.
          </p>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">A realistic 7-day itinerary</h2>
          <div className="space-y-4">
            {[
              ['Days 1–3', 'Ubud', 'Recover from the flight, rice terraces at sunrise, Tirta Empul, monkey forest, one spa afternoon.'],
              ['Days 4–5', 'Uluwatu', 'Cliff beaches, Uluwatu temple and the fire dance at sunset, fresh seafood grilled on Jimbaran beach.'],
              ['Day 6', 'Mount Batur or Nusa Penida', 'Pick your adventure: the 2am volcano trek or the fast boat to Kelingking Beach.'],
              ['Day 7', 'Seminyak', 'Beach clubs, shopping, and a final sunset dinner before the airport (45 min away).'],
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
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Visa:</strong> most nationalities get a 30-day visa on arrival for about $35 — extendable once for another 30 days. Have cash (USD or IDR) ready at the airport counter.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Transport:</strong> rent a scooter ($5-7/day) only if you are genuinely confident — scooter accidents are the number one cause of tourist injuries in Bali, and travel insurance often excludes them if you lack a motorcycle license at home. Otherwise, hire a driver ($35-45/day) or use Grab/Gojek.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Money:</strong> use ATMs inside bank branches or convenience stores, never standalone street ATMs (skimming is common). A universal travel adapter is essential — Indonesia uses European-style two-pin sockets.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Temples:</strong> wear a sarong (usually provided free), never point your feet at a shrine, and women are traditionally asked not to enter during menstruation.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Water:</strong> do not drink tap water — refill stations are everywhere and most hotels provide filtered water. Bring a refillable bottle.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Insurance:</strong> non-negotiable here. Medical evacuation from Bali is expensive, and scooter injuries are common. Check that your policy covers riding.</span></li>
          </ul>

          {/* Store cross-link */}
          <div className="mt-12 bg-sand rounded-2xl p-8">
            <h3 className="text-xl font-semibold font-display mb-2">Packing for Bali?</h3>
            <p className="text-ink/60 text-[15px] mb-5">
              A universal adapter, reef-safe sunscreen, and a packable daypack cover 90% of what travelers forget. We keep a tested gear list in our travel store.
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
          <TicketsCTA city="bali" />
          <DealAlert destination="Bali" />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-ink text-white">
        <div className="container-custom text-center max-w-2xl">
          <p className="eyebrow !text-accent mb-4">Start planning</p>
          <h2 className="text-3xl md:text-4xl font-semibold font-display mb-4">Ready to explore Bali?</h2>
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
