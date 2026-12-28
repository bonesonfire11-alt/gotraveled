import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FaPlane, FaHotel, FaShieldAlt, FaSuitcase } from 'react-icons/fa';
import DealAlert from '@/components/DealAlert';
import TicketsCTA from '@/components/TicketsCTA';

export const metadata: Metadata = {
  title: 'Dubai Travel Guide 2026 - Where to Stay, Costs, Itineraries & Tips | GoTraveled',
  description: 'The complete Dubai travel guide: best areas to stay, realistic daily budgets, 3-5 day itineraries, what to skip, desert safaris, dress code, and when to go.',
  keywords: 'Dubai travel guide, Dubai hotels, where to stay in Dubai, Dubai itinerary, Dubai budget, Burj Khalifa, desert safari, best time to visit Dubai',
};

const bookingUrl = 'https://sp.booking.com/searchresults.html?aid=338584&label=affnetTP_393530915594160&ss=Dubai%2C+United+Arab+Emirates&sb_price_type=total&from_sf=1';

export default function DubaiPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How many days do you need in Dubai?',
        acceptedAnswer: { '@type': 'Answer', text: 'Three to four days covers Dubai comfortably: one for Downtown and the Burj Khalifa, one for old Dubai and the souks, one for the beach or Marina, and one for a desert safari. Dubai also works well as a 24-48 hour stopover — the airport is 15 minutes from the center.' },
      },
      {
        '@type': 'Question',
        name: 'What is the best month to visit Dubai?',
        acceptedAnswer: { '@type': 'Answer', text: 'November through March, when daytime temperatures sit at a pleasant 24-30°C (75-86°F). December and January are peak season with the highest hotel prices. June through September is brutally hot (40-45°C / 104-113°F) but hotels drop to their lowest rates and everything is indoors and air-conditioned.' },
      },
      {
        '@type': 'Question',
        name: 'How much does a trip to Dubai cost per day?',
        acceptedAnswer: { '@type': 'Answer', text: 'Budget travelers can manage on $80-120 per day using hotels in Deira, the metro, and casual dining. Mid-range is $200-300 per day with a 4-star hotel, restaurants, and paid attractions. Dubai luxury starts around $500 per day. Alcohol is the budget killer — expect $10-15 for a beer in licensed hotel bars and restaurants.' },
      },
      {
        '@type': 'Question',
        name: 'Can tourists drink alcohol in Dubai?',
        acceptedAnswer: { '@type': 'Answer', text: 'Yes. Non-Muslim tourists can drink in licensed venues — hotel bars, restaurants, and clubs — without any permit. You can also buy alcohol at the airport duty-free on arrival and take advantage of licensed shops. Drinking in public places or being visibly drunk outside venues is illegal and taken seriously.' },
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
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1920&q=80"
          alt="Dubai skyline at dusk"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/30 to-ink/80"></div>
        <div className="absolute inset-0 flex items-end">
          <div className="container-custom pb-14 text-white">
            <p className="eyebrow !text-accent mb-4">Destination guide — United Arab Emirates</p>
            <h1 className="text-4xl md:text-6xl font-semibold font-display mb-4 max-w-3xl">Dubai beyond the superlatives</h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl font-light">
              Where to stay, what it really costs, and what&apos;s actually worth it — a clear-eyed guide to the world&apos;s most ambitious city.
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
              <p className="font-semibold text-ink">November – March</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Airport</p>
              <p className="font-semibold text-ink">Dubai (DXB)</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Currency</p>
              <p className="font-semibold text-ink">Dirham (AED)</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Daily budget</p>
              <p className="font-semibold text-ink">$80 – $300+</p>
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
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Flights to Dubai</p>
                <p className="text-sm text-ink/50">Compare fares to DXB</p>
              </div>
            </Link>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer sponsored" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaHotel className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Hotels in Dubai</p>
                <p className="text-sm text-ink/50">Deira to the Palm</p>
              </div>
            </a>
            <Link href="/transfers" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaSuitcase className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Airport transfers</p>
                <p className="text-sm text-ink/50">Pre-book arrival pickup</p>
              </div>
            </Link>
            <Link href="/flights#insurance" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaShieldAlt className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Travel insurance</p>
                <p className="text-sm text-ink/50">Healthcare is expensive</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 bg-white">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-semibold font-display mb-6">What Dubai actually is</h2>
          <p className="text-ink/70 mb-4 text-lg leading-relaxed">
            Dubai is a city built on audacity — the world&apos;s tallest building, man-made islands
            visible from space, an indoor ski slope in the desert. In about 25 years it went from a
            regional trading port to one of the most visited cities on earth, and the whole place runs
            at a level of polish and safety few cities anywhere can match.
          </p>
          <p className="text-ink/70 mb-10 leading-relaxed">
            It is also frequently misunderstood. It is not a cheap destination, it is not a beach
            paradise in the Maldives sense, and the famous glitz is only one layer. The most
            interesting Dubai is often the older one — the creek, the souks, the neighborhoods where
            a dozen nationalities eat lunch side by side. This guide covers both Dubais, plus what
            things genuinely cost in 2026.
          </p>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">Where to stay: the honest breakdown</h2>
          <div className="space-y-8">
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Deira &amp; Bur Dubai — value and old-city character</h3>
              <p className="text-ink/70 leading-relaxed">
                The original Dubai, across the creek from the skyscrapers. This is where you eat the
                best food in the city (Pakistani, Indian, Iranian, Filipino — a plate of extraordinary
                biryani for $5) and find 4-star hotels at half the price of the Marina. On the metro,
                gritty in a good way. Best for travelers who care more about experience than a
                resort pool.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Downtown Dubai — the postcard</h3>
              <p className="text-ink/70 leading-relaxed">
                Burj Khalifa, Dubai Mall, the fountain show. Staying here is genuinely convenient —
                everything is walkable and on the metro — but you pay for the address: expect
                $150-300+ for solid hotels. Worth it for a short trip of 2-3 days where time matters
                more than money.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Dubai Marina &amp; JBR — beach city life</h3>
              <p className="text-ink/70 leading-relaxed">
                The expat-favorite strip: a canal lined with towers, restaurants, and the JBR beach
                walk. The beach is public, free, and well-kept — though honestly just okay as beaches
                go. Great for longer stays and families; the tram connects to the metro. Hotels run
                $120-250.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Palm Jumeirah — resort splurge</h3>
              <p className="text-ink/70 leading-relaxed">
                The famous palm-shaped island is pure resort territory — Atlantis, Waldorf, countless
                five-stars. You come here to stay inside your resort, not to explore Dubai. Brilliant
                for a honeymoon-style splurge (from $250, usually $400+), poor value as a base for
                sightseeing since everything is a 25-minute drive away.
              </p>
            </div>
          </div>

          <div className="my-12 bg-sand rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-semibold font-display mb-2">Compare Dubai hotels</h3>
              <p className="text-ink/60 text-[15px]">
                Summer rates can be half of winter rates for the same room — check your dates before assuming Dubai is out of budget.
              </p>
            </div>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer sponsored" className="btn-primary whitespace-nowrap">
              See hotel prices
            </a>
          </div>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">What&apos;s actually worth doing</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">1. Burj Khalifa at sunset — booked in advance</h3>
              <p className="text-ink/70 leading-relaxed">
                The view from the world&apos;s tallest building genuinely delivers. Book the
                &quot;At the Top&quot; ticket online days ahead ($40-60 depending on time and level) —
                sunset slots sell out first and walk-up prices are higher. Budget 90 minutes. The
                honest tip: level 124 is fine; the 148 premium experience costs triple for a modest
                upgrade.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">2. The creek and the souks — the real Dubai</h3>
              <p className="text-ink/70 leading-relaxed">
                Take a 1-dirham abra (wooden boat) across Dubai Creek at dusk, then walk the gold
                and spice souks of Deira. This costs almost nothing and is the most atmospheric
                hour in the city. Follow it with dinner in the surrounding streets — this is where
                Dubai&apos;s food reputation is actually earned.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">3. Desert safari</h3>
              <p className="text-ink/70 leading-relaxed">
                Dune bashing, camel rides, sandboarding, and a BBQ dinner under the stars. It is
                touristy and it is still a great evening. Prices run $40-80 per person — book the
                mid-range operators; the cheapest ones cut corners on the drive and the food. Skip
                the quad-bike upsell unless you genuinely love motorsports.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">4. Al Fahidi historical district</h3>
              <p className="text-ink/70 leading-relaxed">
                Restored wind-tower houses, small museums, and courtyard cafes in the oldest surviving
                neighborhood. Free to wander, quiet in the mornings, and the best antidote to the
                impression that Dubai has no history. Combine it with the coffee museum and an abra
                crossing for a full heritage day.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">5. The Dubai Mall — yes, really</h3>
              <p className="text-ink/70 leading-relaxed">
                Not for the shopping but for the sheer spectacle: an aquarium you can view free from
                the mall floor, an Olympic-size ice rink, and the fountain show outside every 30
                minutes after 6pm (free, and genuinely good — watch from the Apple store terrace).
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">6. What to skip</h3>
              <p className="text-ink/70 leading-relaxed">
                The Dubai Frame is overpriced for what it is. Miracle Garden is impressive only to
                garden enthusiasts. And skip the temptation to rent a supercar for an hour — the
                fines for minor infractions are severe, speed cameras are everywhere, and the
                traffic is not the fantasy.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">What Dubai actually costs</h2>
          <p className="text-ink/70 mb-6 leading-relaxed">
            Dubai is cheaper than its reputation in some ways and more expensive in others. Realistic
            2026 per-person, per-day figures excluding flights:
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
                  <td className="py-4 pr-4">$80 – 120</td>
                  <td className="py-4">Deira hotel, metro, local restaurants, free attractions</td>
                </tr>
                <tr className="border-b border-ink/5">
                  <td className="py-4 pr-4 font-semibold text-ink">Mid-range</td>
                  <td className="py-4 pr-4">$200 – 300</td>
                  <td className="py-4">4-star Marina/Downtown hotel, restaurants, Burj Khalifa, desert safari</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-semibold text-ink">Luxury</td>
                  <td className="py-4 pr-4">$500+</td>
                  <td className="py-4">Palm resort or five-star Downtown, fine dining, private experiences</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-ink/70 mt-6 leading-relaxed">
            Anchor prices: a metro ride is $1-2, taxis are cheap by Western standards ($8-15 across
            town), a local dinner in Deira runs $5-10 while a Marina restaurant main is $25-40. The
            budget killer is alcohol — beer at $10-15 and cocktails at $15-20 in licensed venues.
            Friday-Saturday brunch culture is the local institution: all-you-can-eat-and-drink
            hotel brunches run $60-100 and are honestly good value.
          </p>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">A realistic 4-day itinerary</h2>
          <div className="space-y-4">
            {[
              ['Day 1', 'Downtown', 'Dubai Mall, aquarium, Burj Khalifa at sunset, fountain show after dark.'],
              ['Day 2', 'Old Dubai', 'Al Fahidi in the morning, abra across the creek, gold and spice souks, street-food dinner in Deira.'],
              ['Day 3', 'Beach and Marina', 'JBR beach morning, Marina walk, evening desert safari pickup around 3pm.'],
              ['Day 4', 'Choose your splurge', 'Palm Jumeirah (Atlantis aquarium or a beach club day pass) or the Museum of the Future — book either ahead.'],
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
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Visa:</strong> many nationalities (US, UK, EU, India with US/UK/EU visa or residence) get a visa on arrival — check before booking, rules vary sharply by passport.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Dress code:</strong> more relaxed than the myths suggest — shorts and t-shirts are fine in malls, beaches, and restaurants. Cover shoulders and knees in souks, mosques, and government areas as a matter of respect. Beachwear stays at the beach.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Transport:</strong> the metro is excellent, driverless, and covers most of what tourists need — get a Nol card at any station. Taxis are metered and honest; Uber/Careem cost slightly more. Renting a car is unnecessary for most visitors.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Weekend:</strong> the weekend is Saturday-Sunday, but Friday prayers mean some shops open late morning. Brunch culture peaks Friday and Saturday.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Ramadan:</strong> eating and drinking in public during daylight hours is restricted during Ramadan — restaurants serve tourists behind screens, and the evenings come alive after iftar. It is still a fascinating time to visit, with lower crowds.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Laws:</strong> zero tolerance for drugs including some prescription medications common elsewhere — check the UAE controlled-medicines list before flying. Public intoxication, swearing, and rude gestures (yes, even in traffic) can genuinely get you arrested.</span></li>
          </ul>

          {/* Store cross-link */}
          <div className="mt-12 bg-sand rounded-2xl p-8">
            <h3 className="text-xl font-semibold font-display mb-2">Packing for Dubai?</h3>
            <p className="text-ink/60 text-[15px] mb-5">
              High-SPF sunscreen, a light layer for aggressive air-conditioning, and a power adapter
              (UAE uses UK-style three-pin sockets) top the list. We keep a tested gear list in our travel store.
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
          <TicketsCTA city="dubai" />
          <DealAlert destination="Dubai" />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-ink text-white">
        <div className="container-custom text-center max-w-2xl">
          <p className="eyebrow !text-accent mb-4">Start planning</p>
          <h2 className="text-3xl md:text-4xl font-semibold font-display mb-4">Ready to explore Dubai?</h2>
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
