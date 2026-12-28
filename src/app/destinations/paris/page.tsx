import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FaPlane, FaHotel, FaShieldAlt, FaSuitcase } from 'react-icons/fa';
import DealAlert from '@/components/DealAlert';
import TicketsCTA from '@/components/TicketsCTA';

export const metadata: Metadata = {
  title: 'Paris Travel Guide 2026 - Where to Stay, Costs, Itineraries & Tips | GoTraveled',
  description: 'The complete Paris travel guide: best arrondissements to stay in, realistic daily budgets, 3-5 day itineraries, museum pass math, pickpocket avoidance, and when to go.',
  keywords: 'Paris travel guide, Paris hotels, where to stay in Paris, Paris itinerary, Paris budget, Eiffel Tower, Louvre, best time to visit Paris',
};

const bookingUrl = 'https://sp.booking.com/searchresults.html?aid=338584&label=affnetTP_393530915594160&ss=Paris%2C+France&sb_price_type=total&from_sf=1';

export default function ParisPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How many days do you need in Paris?',
        acceptedAnswer: { '@type': 'Answer', text: 'Four days is the minimum to do Paris justice: one for the classic icons (Eiffel Tower, Champs-Élysées, Arc de Triomphe), one for the Louvre and Tuileries, one for Montmartre and the Marais, and one for wandering or a Versailles day trip. A week lets you slow down and live the city rather than chase it.' },
      },
      {
        '@type': 'Question',
        name: 'What is the best month to visit Paris?',
        acceptedAnswer: { '@type': 'Answer', text: 'May, June, September, and early October offer the best balance of weather, daylight, and manageable crowds. July and August are warm but packed — and many local restaurants close in August. Winter is cold and gray but magical at Christmas, with the year\'s lowest hotel prices in January and February.' },
      },
      {
        '@type': 'Question',
        name: 'How much does a trip to Paris cost per day?',
        acceptedAnswer: { '@type': 'Answer', text: 'Budget travelers can manage on $100-140 per day with a budget hotel or hostel, bakery lunches, and the metro. Mid-range is $220-320 per day with a 3-4 star hotel and restaurant dinners. Paris luxury starts around $500. Museum passes, prix-fixe lunch menus, and picnics are the great money-savers.' },
      },
      {
        '@type': 'Question',
        name: 'Is the Paris Museum Pass worth it?',
        acceptedAnswer: { '@type': 'Answer', text: 'Yes if you plan to visit three or more paid museums or monuments. The 4-day pass costs around €70 and covers the Louvre, Orsay, Versailles, Arc de Triomphe, and Sainte-Chapelle — individually those five alone exceed the pass price. Just as valuable: it lets you skip ticket lines at most sites, which in summer can save hours.' },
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
          src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1920&q=80"
          alt="Paris rooftops and the Eiffel Tower"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/30 to-ink/80"></div>
        <div className="absolute inset-0 flex items-end">
          <div className="container-custom pb-14 text-white">
            <p className="eyebrow !text-accent mb-4">Destination guide — France</p>
            <h1 className="text-4xl md:text-6xl font-semibold font-display mb-4 max-w-3xl">Paris, without the clichés</h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl font-light">
              Which arrondissement to base in, what it really costs, and how to see the icons without spending your trip in lines.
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
              <p className="font-semibold text-ink">May – June, Sept – Oct</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Airport</p>
              <p className="font-semibold text-ink">Charles de Gaulle (CDG)</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Currency</p>
              <p className="font-semibold text-ink">Euro (EUR)</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-ink/40 font-semibold mb-1">Daily budget</p>
              <p className="font-semibold text-ink">$100 – $320+</p>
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
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Flights to Paris</p>
                <p className="text-sm text-ink/50">Compare fares to CDG</p>
              </div>
            </Link>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer sponsored" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaHotel className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Hotels in Paris</p>
                <p className="text-sm text-ink/50">Every arrondissement</p>
              </div>
            </a>
            <Link href="/transfers" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaSuitcase className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Airport transfers</p>
                <p className="text-sm text-ink/50">CDG to the center</p>
              </div>
            </Link>
            <Link href="/flights#insurance" className="card p-5 flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <FaShieldAlt className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-ink group-hover:text-primary transition-colors">Travel insurance</p>
                <p className="text-sm text-ink/50">Cover the trip</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 bg-white">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-semibold font-display mb-6">The Paris that rewards you</h2>
          <p className="text-ink/70 mb-4 text-lg leading-relaxed">
            Paris is the most visited city on earth for a reason — no other city concentrates this much
            art, architecture, food, and sheer beauty into such a walkable space. The great secret is
            that Paris rewards the flâneur: the best hours of a trip here are rarely the ones inside
            the famous museums. They are the ones spent walking the Seine at dusk, nursing a coffee at
            a zinc counter, or getting lost in the Marais on a Sunday.
          </p>
          <p className="text-ink/70 mb-10 leading-relaxed">
            The honest counterpoints: it is expensive, the summer crowds at the marquee sights are
            real, pickpockets work the tourist corridors hard, and some famous experiences are
            honestly underwhelming. This guide is about maximizing the first Paris and sidestepping
            the second.
          </p>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">Where to stay: arrondissements decoded</h2>
          <div className="space-y-8">
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">The Marais (3rd/4th) — best all-round base</h3>
              <p className="text-ink/70 leading-relaxed">
                Medieval lanes, the best falafel in Europe, independent boutiques, and walking distance
                to Notre-Dame, the Seine, and the Pompidou. Central without being tourist-trampled,
                lively without being loud. Hotels run $150-300 for solid 3-4 stars. If you are unsure
                where to stay, stay here.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Saint-Germain (6th) — the classic postcard</h3>
              <p className="text-ink/70 leading-relaxed">
                The literary Left Bank of legend — Café de Flore, bookshops, galleries. Beautiful,
                central, and expensive: this is one of the priciest arrondissements in the city.
                Worth it if the fantasy is the point; the Marais gives similar magic for less.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">Montmartre (18th) — village charm, real value</h3>
              <p className="text-ink/70 leading-relaxed">
                A hilltop village inside the city — Sacré-Cœur, vineyard, cobbled squares. Hotels are
                notably cheaper ($100-200) and the neighborhood feel is genuine. The trade-offs:
                it is far from the center (metro rides are part of life), and the streets around
                Pigalle and the steps below Sacré-Cœur are the city&apos;s most aggressive tourist traps.
              </p>
            </div>
            <div className="border-l-2 border-accent pl-6">
              <h3 className="text-2xl font-semibold font-display mb-2">The 7th — Eiffel views at Eiffel prices</h3>
              <p className="text-ink/70 leading-relaxed">
                Elegant, quiet, residential — and expensive. Stay here if waking up to a tower view
                is the dream and the budget is flexible ($250+). Otherwise, visit it for the morning
                and base yourself somewhere with more life after dark.
              </p>
            </div>
          </div>

          <div className="my-12 bg-sand rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-semibold font-display mb-2">Compare Paris hotels</h3>
              <p className="text-ink/60 text-[15px]">
                Paris hotel prices swing hard with fashion weeks and trade fairs — check your exact dates early, and book refundable.
              </p>
            </div>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer sponsored" className="btn-primary whitespace-nowrap">
              See hotel prices
            </a>
          </div>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">What&apos;s actually worth doing</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">1. The Eiffel Tower — book the summit weeks ahead</h3>
              <p className="text-ink/70 leading-relaxed">
                Timed tickets for the summit sell out days to weeks in advance — book the moment your
                dates are firm (about €28 for summit access). The honest view: going up is worth it
                once. The better daily pleasure is watching it sparkle from the Champ de Mars or the
                Trocadéro for five minutes every hour after dark — free, and it never gets old.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">2. The Louvre — but with a plan</h3>
              <p className="text-ink/70 leading-relaxed">
                The world&apos;s largest museum will eat a whole day if you let it. Enter via the Carrousel
                du Louvre underground entrance (shorter lines than the pyramid), pick three or four
                wings maximum, and accept that the Mona Lisa room is a crowded scramble — the painting
                is small, behind glass, and honestly the least satisfying masterpiece in the building.
                The Denon wing&apos;s Italian galleries and the Napoleon III apartments are better hours.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">3. Musée d&apos;Orsay — the better museum day</h3>
              <p className="text-ink/70 leading-relaxed">
                If you only do one museum properly, many Parisians would argue for this one: the
                greatest Impressionist collection on earth inside a Beaux-Arts railway station.
                Monet, Van Gogh, Degas, Renoir — in two to three hours you can actually see it all,
                which the Louvre will never allow.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">4. Walk the Seine from Notre-Dame to the Eiffel Tower</h3>
              <p className="text-ink/70 leading-relaxed">
                Free, flat, and the single best walk in Paris — bouquinistes, bridges, the islands,
                and nearly every icon in one golden hour. Do it in late afternoon light. Notre-Dame
                itself reopened to visitors in December 2024; entry is free but reserve a timed slot
                online.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">5. Montmartre before the crowds</h3>
              <p className="text-ink/70 leading-relaxed">
                Arrive at Sacré-Cœur before 9am and you share the steps with almost no one — the
                panoramic view over Paris is the best free one in the city. Then wander the back
                streets (rue Lepic, place du Tertre is skippable-kitsch) and have coffee where locals
                do. Ignore every street artist who approaches you.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold font-display mb-2 text-primary">6. Versailles — the worthwhile day trip</h3>
              <p className="text-ink/70 leading-relaxed">
                Forty minutes on the RER C. The Hall of Mirrors lives up to it; the gardens are the
                real star and free on most days outside fountain-show season. Book the timed palace
                entry in advance, go when it opens, and rent a bike or golf cart for the gardens —
                they are far bigger than they look.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">What Paris actually costs</h2>
          <p className="text-ink/70 mb-6 leading-relaxed">
            Paris is expensive but manageable with local habits. Realistic 2026 per-person, per-day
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
                  <td className="py-4 pr-4">$100 – 140</td>
                  <td className="py-4">Budget hotel or hostel, bakery lunches, one museum a day, metro</td>
                </tr>
                <tr className="border-b border-ink/5">
                  <td className="py-4 pr-4 font-semibold text-ink">Mid-range</td>
                  <td className="py-4 pr-4">$220 – 320</td>
                  <td className="py-4">Central 3-4 star hotel, bistro dinners, museums and a day trip</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-semibold text-ink">Luxury</td>
                  <td className="py-4 pr-4">$500+</td>
                  <td className="py-4">Palace-grade hotel, Michelin meals, private tours</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-ink/70 mt-6 leading-relaxed">
            Anchor prices: a coffee standing at the bar is €1.50-2 (sitting at a terrace doubles or
            triples it), a baguette sandwich €5-7, a prix-fixe bistro lunch €18-25, dinner for two
            with wine €80-120. The metro is €2.15 a ride — buy a Navigo Easy card and load it. The
            big saver: lunch is the same food as dinner at half the price, so make lunch the main
            meal and picnic at night.
          </p>

          <h2 className="text-3xl font-semibold font-display mb-6 mt-14">A realistic 4-day itinerary</h2>
          <div className="space-y-4">
            {[
              ['Day 1', 'The icons', 'Trocadéro at opening, Eiffel Tower (pre-booked), Seine walk to Notre-Dame and the islands.'],
              ['Day 2', 'The Louvre and Tuileries', 'Museum morning with a plan, Tuileries garden, Orsay or Orangerie in the afternoon — they are five minutes apart.'],
              ['Day 3', 'Montmartre and the Marais', 'Sacré-Cœur before 9am, back-street wander, then the Marais for lunch, shops, and Place des Vosges.'],
              ['Day 4', 'Versailles or slow Paris', 'The palace day trip — or stay in town and simply live the city: market morning, museum pass leftovers, final Seine sunset.'],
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
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Pickpockets:</strong> the one real hazard. They work the metro (especially Line 1), the Eiffel Tower crowds, and the steps of Sacré-Cœur. Phone in front pocket, bag zipped and worn crossbody, never hang it on a cafe chair. Ignore clipboard petitioners and anyone who &quot;finds&quot; a gold ring — both are classic openers.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Language:</strong> you do not need French, but you do need one word: say &quot;Bonjour&quot; when entering any shop or restaurant, every time. It is the single biggest unlock in French service culture — skipping it reads as rude.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Closures:</strong> many museums close Monday or Tuesday (the Louvre closes Tuesdays, Orsay Mondays) — check before planning. Many restaurants close Sunday and in August.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Airport:</strong> from CDG, the RER B train is the smart default (about €11, 35 minutes to central Paris). Taxis have flat rates to the Right and Left Banks (€56-65) — worthwhile with luggage or a group, a waste solo.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Tipping:</strong> service is included by law. Rounding up or leaving a euro or two is appreciated; American-style tipping is unnecessary.</span></li>
            <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Water:</strong> tap water is excellent and free — ask for &quot;une carafe d&apos;eau&quot; in restaurants and refill at the green Wallace fountains around the city.</span></li>
          </ul>

          {/* Store cross-link */}
          <div className="mt-12 bg-sand rounded-2xl p-8">
            <h3 className="text-xl font-semibold font-display mb-2">Packing for Paris?</h3>
            <p className="text-ink/60 text-[15px] mb-5">
              A secure crossbody bag, comfortable walking shoes (you will walk 15,000 steps a day),
              and a European adapter top the list. We keep a tested gear list in our travel store.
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
          <TicketsCTA city="paris" />
          <DealAlert destination="Paris" />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-ink text-white">
        <div className="container-custom text-center max-w-2xl">
          <p className="eyebrow !text-accent mb-4">Start planning</p>
          <h2 className="text-3xl md:text-4xl font-semibold font-display mb-4">Ready to explore Paris?</h2>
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
