import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FaPlane, FaHotel, FaShieldAlt, FaSuitcase } from 'react-icons/fa';
import DealAlert from '@/components/DealAlert';
import TicketsCTA from '@/components/TicketsCTA';

export const metadata: Metadata = {
  title: 'Thailand Travel Guide 2026 - Bangkok, Chiang Mai, Islands, Costs & Tips | GoTraveled',
  description: 'The complete Thailand travel guide: Bangkok, Chiang Mai, and which islands to choose, realistic daily budgets, 10-14 day itineraries, common scams, and when to go.',
  keywords: 'Thailand travel guide, Thailand itinerary, Bangkok hotels, Thai islands, Phuket vs Krabi, Thailand budget, best time to visit Thailand, Thailand scams',
};

const bookingUrl = 'https://sp.booking.com/searchresults.html?aid=338584&label=affnetTP_393530915594160&ss=Bangkok%2C+Thailand&sb_price_type=total&from_sf=1';

export default function ThailandPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How many days do you need in Thailand?',
        acceptedAnswer: { '@type': 'Answer', text: 'Ten to fourteen days is the classic first trip: two or three days in Bangkok, three or four in Chiang Mai and the north, and four or five on the islands. Shorter trips should pick two of the three regions rather than racing through all of them — Thailand rewards slowing down, and the distances are bigger than the map suggests.' },
      },
      {
        '@type': 'Question',
        name: 'What is the best month to visit Thailand?',
        acceptedAnswer: { '@type': 'Answer', text: 'November through February is the cool, dry season — the best weather and the biggest crowds, especially around Christmas and New Year. March to May is hot but manageable. The rainy season (June to October) means short dramatic downpours, green landscapes, low prices, and far fewer tourists — many experienced travelers prefer it. The Gulf islands (Samui, Phangan, Tao) run on a different calendar and are driest when the Andaman coast is wettest.' },
      },
      {
        '@type': 'Question',
        name: 'How much does a trip to Thailand cost per day?',
        acceptedAnswer: { '@type': 'Answer', text: 'Thailand remains one of the world\'s great value destinations. Backpackers manage on $30-50 per day. Mid-range comfort — boutique hotels, restaurant meals, some tours — runs $70-120. Luxury starts around $200, which buys a standard of resort that would cost three times as much in Europe. Street food meals cost $1.50-3 and are often the best food of the trip.' },
      },
      {
        '@type': 'Question',
        name: 'Is Thailand safe for tourists?',
        acceptedAnswer: { '@type': 'Answer', text: 'Very safe by any global standard — violent crime against tourists is rare. The real risks are scooter accidents (the leading cause of tourist injuries and deaths), drink spiking at some full-moon-style parties, and a well-oiled menu of small scams in tourist Bangkok. Insurance that covers scooters — and the license to ride one — matters more here than almost anywhere.' },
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
          src="https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1920&q=80"
          alt="Thai longtail boats in turquoise water"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/30 to-ink/80"></div>
        <div className="absolute inset-0 flex items-end">
          <div className="container-custom pb-14 text-white">
            <p className="eyebrow !text-accent mb-4">Destination guide — Thailand</p>
            <h1 className="text-4xl md:text-6xl font-semibold font-display mb-4 max-w-3xl">Thailand, three trips in one</h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl font-light">
              Bangkok&apos;s chaos, the northern mountains, and which islands are actually right for you — one honest guide.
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
              <p className="font-semibold text-ink">November – February</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Main airport</p>
              <p className="font-semibold text-ink">Bangkok (BKK)</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Currency</p>
              <p className="font-semibold text-ink">Baht (THB)</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Daily budget</p>
              <p className="font-semibold text-ink">$30 – $120+</p>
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
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Flights to Bangkok</p>
                <p className="text-sm text-ink/50">Compare fares to BKK</p>
              </div>
            </Link>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer sponsored" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaHotel className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Hotels in Thailand</p>
                <p className="text-sm text-ink/50">City, north & islands</p>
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
                <p className="text-sm text-ink/50">Scooter coverage matters</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 bg-white">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-semibold font-display mb-6">Why Thailand keeps winning</h2>
          <p className="text-ink/70 mb-4 text-lg leading-relaxed">
            Thailand has been Southeast Asia&apos;s most-visited country for decades, and the reason
            is not any single attraction — it is the completeness. Great food on every corner for a
            few dollars. Beaches that genuinely look like the photos. A deep, living Buddhist culture.
            Infrastructure easy enough for first-time international travelers, with enough edge to
            keep it an adventure.
          </p>
          <p className="text-ink/70 mb-10 leading-relaxed">
            The mistake is treating it as one place. Thailand is three distinct trips — electric,
            overwhelming Bangkok; the cool mountain culture of the north; and an island world that
            itself splits into very different personalities. This guide helps you choose and sequence
            them, with honest notes on what to skip.
          </p>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">Bangkok: 2-3 days of glorious chaos</h2>
          <p className="text-ink/70 mb-4 leading-relaxed">
            Bangkok assaults and seduces in equal measure — a megacity of gold-spired temples wedged
            between megamalls, canal boats, and some of the best street food on earth. The essential
            core: the Grand Palace and Wat Phra Kaew (go at opening, cover shoulders and knees),
            Wat Pho&apos;s reclining Buddha next door, and Wat Arun across the river at sunset.
          </p>
          <p className="text-ink/70 mb-4 leading-relaxed">
            Eat on the street — Yaowarat (Chinatown) after dark is the single best food evening in
            the country, a mile of smoking woks and plastic stools. Take the Chao Phraya river boats
            as transport; they are cheap, fast, and the best sightseeing in the city. And use the
            BTS Skytrain and MRT — Bangkok traffic is legendary for a reason.
          </p>
          <p className="text-ink/70 mb-10 leading-relaxed">
            Honest notes: Khao San Road is a backpacker theme park — fine for one beer, not a reason
            to cross the city. Tuk-tuks are a fun one-time ride but cost more than metered taxis for
            the same trip; insist on the meter in cabs or use Grab. And any friendly stranger telling
            you a temple is &quot;closed today&quot; is starting the city&apos;s oldest scam — it is never closed.
          </p>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">The north: Chiang Mai and the mountains</h2>
          <p className="text-ink/70 mb-4 leading-relaxed">
            A 70-minute flight or the famous overnight sleeper train from Bangkok, and the temperature
            and tempo both drop. Chiang Mai&apos;s old city is a moated square of 300-plus temples,
            excellent cafes, and night markets — the Sunday Walking Street market is the best in
            Thailand. This is also the base for what many call the best experience in the country:
            an ethical elephant sanctuary day, watching rescued elephants in forest rather than
            riding them (riding is cruel — choose only no-riding, no-performance sanctuaries).
          </p>
          <p className="text-ink/70 mb-10 leading-relaxed">
            Add a day trip up Doi Suthep for the mountain temple over the city, and if you have time,
            the winding mountain road to Pai — a laid-back valley town of hot springs and canyon
            sunsets — for two slow nights. One warning: February through April is burning season in
            the north, when agricultural smoke can blanket the valleys — those months belong to the
            islands instead.
          </p>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">The islands: choose by personality</h2>
          <div className="space-y-8">
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Phuket — big, easy, built for everyone</h3>
              <p className="text-ink/70 leading-relaxed">
                Thailand&apos;s largest island has an international airport, every hotel tier, and beaches
                for every taste — from busy Patong (party central; avoid unless that is the point) to
                calmer Kata, Karon, and the quieter north. The most convenient island, the most
                developed, and the least exotic. Great for families and first-timers.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Krabi &amp; Railay — the postcard one</h3>
              <p className="text-ink/70 leading-relaxed">
                Limestone karsts rising from turquoise water — the Thailand of the posters. Railay
                Beach, reachable only by longtail boat, is one of the most beautiful beach settings
                on earth and a world-class rock-climbing mecca. Base in Ao Nang for practicality,
                day-trip by boat constantly. Also the jumping-off point for the Phi Phi islands —
                beautiful but crowded; go early or consider a sunrise tour.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Koh Samui, Phangan &amp; Tao — the Gulf trio</h3>
              <p className="text-ink/70 leading-relaxed">
                Samui is the polished resort island with its own airport. Koh Phangan is the party
                island of Full Moon fame — but also genuinely lovely quiet beaches away from Haad Rin.
                Koh Tao is the budget diving capital of the world — open-water certification for
                around $300, one of the cheapest anywhere. Crucially, the Gulf islands have their
                driest weather when the Andaman side is wettest (and vice versa) — pick your coast
                by season, not just preference.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Koh Lanta &amp; the quieter south — for slowing down</h3>
              <p className="text-ink/70 leading-relaxed">
                If the dream is a hammock and a long empty beach rather than a beach club, Lanta —
                and even quieter islands like Koh Kradan or Koh Lipe further south — deliver the
                Thailand of twenty years ago. Fewer direct connections, higher ferry effort, rewarded
                with emptiness.
              </p>
            </div>
          </div>

          <div className="my-12 bg-sand rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-semibold font-display mb-2">Compare Thailand hotels</h3>
              <p className="text-ink/60 text-[15px]">
                Thai hotels are remarkable value — boutique rooms with pools often run $40-70. Check live rates for your dates; island prices swing hard with the seasons.
              </p>
            </div>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer sponsored" className="btn-primary whitespace-nowrap">
              See hotel prices
            </a>
          </div>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">What Thailand actually costs</h2>
          <p className="text-ink/70 mb-6 leading-relaxed">
            Realistic 2026 per-person, per-day figures excluding international flights:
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
                  <td className="py-4 pr-4">$30 – 50</td>
                  <td className="py-4">Guesthouses and hostels, street food, local buses and trains</td>
                </tr>
                <tr className="border-b border-ink/5">
                  <td className="py-4 pr-4 font-semibold text-ink">Mid-range</td>
                  <td className="py-4 pr-4">$70 – 120</td>
                  <td className="py-4">Boutique hotels with pools, restaurant meals, tours, domestic flights</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-semibold text-ink">Luxury</td>
                  <td className="py-4 pr-4">$200+</td>
                  <td className="py-4">Beachfront resorts, private guides, fine dining</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-ink/70 mt-6 leading-relaxed">
            Anchor prices: a plate of pad thai or green curry from a street cart costs $1.50-3, a
            restaurant dinner for two $15-25, a one-hour Thai massage $8-12, a beer at a local bar
            $2-3. Domestic flights between Bangkok, Chiang Mai, and Phuket often run $30-60 booked
            ahead. Tourist areas of Bangkok and the famous islands cost meaningfully more than
            everywhere else — even so, Thailand rarely feels expensive.
          </p>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">A realistic 12-day itinerary</h2>
          <div className="space-y-4">
            {[
              ['Days 1–3', 'Bangkok', 'Grand Palace and Wat Pho at opening, Wat Arun at sunset, Yaowarat food night, river boats, one slow afternoon recovering from the flight.'],
              ['Days 4–7', 'Chiang Mai & the north', 'Temples of the old city, ethical elephant sanctuary day, Sunday market if you time it right, Doi Suthep — optional two nights in Pai.'],
              ['Days 8–12', 'The islands', 'Fly south and slow down: Railay and Krabi for drama, Phuket for convenience, or the Gulf trio by season. End with two unscheduled beach days — you will want them.'],
            ].map(([days, place, desc]) => (
              <div key={days} className="flex gap-5 items-start">
                <div className="w-24 shrink-0 pt-1">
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
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Scooters:</strong> the freedom is real and so is the danger — scooter accidents are the leading cause of tourist injury in Thailand. Legally you need an international driving permit with a motorcycle endorsement; without it you are riding unlicensed and most travel insurance will not cover your injuries. If you do ride: helmet always, no alcohol ever, and photograph the bike before leaving the rental shop.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Classic scams:</strong> the &quot;temple is closed&quot; redirect to a gem shop, jet-ski damage claims, tuk-tuk &quot;tours&quot; that are commission drives to tailor shops, and rigged taxi meters at the airport. All are easily avoided: use Grab or the official airport taxi stands, and be politely deaf to unsolicited helpfulness near the big sights.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Temple etiquette:</strong> shoulders and knees covered (carry a light sarong), shoes off before entering any temple building, never point feet toward a Buddha image, and never climb on ruins for photos. The monarchy is deeply revered — negative comments about the royal family are not just rude, they are illegal.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Money:</strong> cash is king outside malls and hotels. ATM fees for foreign cards run about 220 baht per withdrawal, so withdraw larger amounts less often. Cards are accepted at hotels, malls, and upscale restaurants; street food and markets are cash only.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Health:</strong> drink bottled or filtered water, go easy on ice-free confidence in remote areas, and pack rehydration salts — most Thailand &quot;food poisoning&quot; is mild and short, but heat dehydration is the sneakier risk. Hospital care in Bangkok is genuinely world-class.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Visas:</strong> many nationalities including the US, UK, and EU get a 60-day visa exemption on arrival — check current rules before you fly as they have changed several times recently.</span></li>
          </ul>

          {/* Store cross-link */}
          <div className="mt-12 bg-sand rounded-2xl p-8">
            <h3 className="text-xl font-semibold font-display mb-2">Packing for Thailand?</h3>
            <p className="text-ink/60 text-[15px] mb-5">
              Reef-safe sunscreen, a light temple-appropriate layer, a dry bag for boat days, and a
              universal adapter. We keep a tested gear list in our travel store.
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
          <TicketsCTA city="thailand" />
          <DealAlert destination="Thailand" />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-ink text-white">
        <div className="container-custom text-center max-w-2xl">
          <p className="eyebrow !text-accent mb-4">Start planning</p>
          <h2 className="text-3xl md:text-4xl font-semibold font-display mb-4">Ready to explore Thailand?</h2>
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
