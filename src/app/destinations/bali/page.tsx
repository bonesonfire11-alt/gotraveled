import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FaPlane, FaHotel, FaShieldAlt, FaSuitcase } from 'react-icons/fa';
import DealAlert from '@/components/DealAlert';
import TicketsCTA from '@/components/TicketsCTA';

export const metadata: Metadata = {
  title: 'Bali Travel Guide 2027 - Where to Stay, Costs, Itinerary & Best Time | GoTraveled',
  description: 'Plan Bali in 2027: honest area-by-area advice, realistic daily costs, 3/5/7-day itineraries, best months to visit, visas, transport, and the mistakes to avoid.',
  keywords: 'Bali travel guide, Bali itinerary, where to stay in Bali, Bali cost, best time to visit Bali, Ubud, Seminyak, Canggu, Uluwatu, Bali hotels',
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
        acceptedAnswer: { '@type': 'Answer', text: "Five to seven days is the sweet spot for a first Bali trip: two or three nights in Ubud, then three or four nights on the coast. Three days covers a compressed highlights loop, while ten days lets you add Nusa Penida, Sidemen, or the north without spending the whole trip in traffic." },
      },
      {
        '@type': 'Question',
        name: 'What is the best month to visit Bali?',
        acceptedAnswer: { '@type': 'Answer', text: "May, June, and September usually offer the best mix of dry weather, manageable crowds, and softer hotel prices. July and August are reliably sunny but busy and expensive. November through March is wetter and more humid, though rain often arrives in short bursts and prices drop." },
      },
      {
        '@type': 'Question',
        name: 'How much does a trip to Bali cost per day?',
        acceptedAnswer: { '@type': 'Answer', text: "As a 2027 planning baseline, budget travelers can manage on about $35-60 per day, mid-range travelers should expect $90-150, and comfortable luxury starts around $250 per person per day. Foreign visitors should also budget for the IDR 500,000 visa on arrival and the IDR 150,000 Bali tourist levy when those apply." },
      },
      {
        '@type': 'Question',
        name: 'Is Bali safe for tourists?',
        acceptedAnswer: { '@type': 'Answer', text: "Bali is generally safe, with low violent crime. The bigger risks are practical: scooter crashes, strong currents at some beaches, petty theft in crowded areas, and dehydration or heat exhaustion on volcano treks. Wear a helmet, check surf warnings, use hotel safes, and make sure insurance covers the activities you actually plan to do." },
      },
      {
        '@type': 'Question',
        name: 'Do US and Canadian tourists need a visa for Bali?',
        acceptedAnswer: { '@type': 'Answer', text: "Most US and Canadian passport holders can use Indonesia’s 30-day visa on arrival or apply for an e-VOA before travel. The official fee is IDR 500,000, passports must be valid for at least six months, and travelers need an onward or return ticket. Check Indonesia’s official immigration portal before departure because entry rules can change." },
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
            <h1 className="text-4xl md:text-6xl font-semibold font-display mb-4 max-w-4xl">Bali travel guide for 2027: honest and complete</h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl font-light">
              Where to stay, what it really costs, when to go, and how to build an itinerary that doesn’t spend half the trip in traffic.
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
              <p className="font-semibold text-ink">May, June, September</p>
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
              <p className="font-semibold text-ink">$35 – $150+</p>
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
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-3">
            <article className="lg:col-span-2">
              <div className="bg-cream border border-ink/5 rounded-2xl p-6 mb-10">
                <p className="eyebrow mb-3">Quick answer</p>
                <p className="text-ink/80 leading-relaxed">
                  For a first trip, plan five to seven days: two or three nights in Ubud and three or four in Uluwatu, Seminyak, or Canggu. May, June, and September are the easiest months. Budget roughly $35-60 per day backpacking or $90-150 for mid-range comfort, plus the visa and tourist levy. If you already know you want a pool, book the area before the room — our guide to <Link href="/blog/best-hotels-in-bali" className="text-primary font-semibold hover:underline">the best hotels in Bali by area and budget</Link> goes deeper on that decision.
                </p>
              </div>

              <h2 className="text-3xl font-semibold font-display mb-6">Why Bali still earns the hype</h2>
              <p className="text-ink/70 mb-4 text-lg leading-relaxed">
                On one of my first mornings in Bali, I watched a family in a $28 guesthouse and a couple from a clifftop resort end up on the same narrow path above the rice terraces. Same mist. Same roosters. Same sunrise. That is Bali’s trick: the island can be cheap or absurdly luxurious, but the best moments are often shared by everyone.
              </p>
              <p className="text-ink/70 mb-10 leading-relaxed">
                The less flattering truth is that Bali is not one easy beach destination. The south is traffic-clogged, some famous beaches are better for photos than swimming, and August crowds can drain the fun out of places that look empty online. This Bali travel guide is built around the choices that matter: which base fits your trip, how much money to bring, when the weather cooperates, and what deserves a place on a limited itinerary.
              </p>

              <h2 className="text-3xl font-semibold font-display mb-6 mt-14">Where to stay in Bali: choose the base first</h2>
              <div className="space-y-8">
                <div className="border-l-2 border-accent pl-6">
                  <h3 className="text-2xl font-semibold font-display mb-2">Ubud — culture, jungle, and rice terraces</h3>
                  <p className="text-ink/70 leading-relaxed">
                    Ubud is the best first stop for temples, crafts, yoga, waterfalls, and green interiors. Stay two or three nights and visit Tegalalang before 7am. Jungle-view boutique rooms with pools often land around $60-120, though valley settings usually mean driving to dinner.
                  </p>
                </div>
                <div className="border-l-2 border-accent pl-6">
                  <h3 className="text-2xl font-semibold font-display mb-2">Seminyak — polished and convenient</h3>
                  <p className="text-ink/70 leading-relaxed">
                    Seminyak suits couples and first-timers who want restaurants, shopping, sunset beach clubs, and easy airport access. The beach is dramatic but surf can be rough, and quiet is scarce. Mid-range hotels commonly run $80-150; the best value is often a lane or two back from the sand.
                  </p>
                </div>
                <div className="border-l-2 border-accent pl-6">
                  <h3 className="text-2xl font-semibold font-display mb-2">Canggu — surf, cafes, and gridlock</h3>
                  <p className="text-ink/70 leading-relaxed">
                    Canggu is the social choice: beginner-friendly surf, cafes, coworking, and a younger crowd. It also shows Bali’s growing pains: jammed shortcut roads, constant construction, and deceptive distances. Stay near Batu Bolong or Berawa if walkability matters.
                  </p>
                </div>
                <div className="border-l-2 border-accent pl-6">
                  <h3 className="text-2xl font-semibold font-display mb-2">Uluwatu — cliffs, beaches, and space</h3>
                  <p className="text-ink/70 leading-relaxed">
                    The Bukit peninsula has Bali’s most dramatic coastline: limestone cliffs, turquoise water, Padang Padang, Bingin, and sunset bars over the surf. It is my pick for scenery over shopping. Everything is spread out, so budget for drivers or be genuinely confident on a scooter.
                  </p>
                </div>
                <div className="border-l-2 border-accent pl-6">
                  <h3 className="text-2xl font-semibold font-display mb-2">Sanur or Sidemen — the quieter alternatives</h3>
                  <p className="text-ink/70 leading-relaxed">
                    Sanur is flat, calm, family-friendly, and the practical fast-boat gateway to Nusa Penida. Sidemen is the opposite of the south: rice terraces, Mount Agung views, small guesthouses, and almost no nightlife. If silence matters more than brunch, Sidemen may be the best two nights of the trip.
                  </p>
                </div>
              </div>

              <div className="my-12 bg-sand rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-6">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold font-display mb-2">Compare Bali hotels before flights</h3>
                  <p className="text-ink/60 text-[15px]">
                    Room rates swing hard by season and area. Check live prices for your exact dates before locking in the itinerary.
                  </p>
                </div>
                <a href={bookingUrl} target="_blank" rel="noopener noreferrer sponsored" className="btn-primary whitespace-nowrap">
                  See hotel prices
                </a>
              </div>

              <h2 className="text-3xl font-semibold font-display mb-6 mt-14">Best time to visit Bali</h2>
              <p className="text-ink/70 mb-4 leading-relaxed">
                Bali is warm year-round, so the real decision is rain, humidity, crowds, and price. The broad dry season runs roughly April to October; the wetter season is November to March. Indonesia’s official tourism guidance gives the same pattern, while also warning that tropical seasons are becoming less predictable.
              </p>
              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-cream rounded-xl p-5 border border-ink/5">
                  <p className="font-semibold text-ink mb-2">May, June, September</p>
                  <p className="text-sm text-ink/60 leading-relaxed">Best overall balance: mostly dry, bright, less crowded than peak summer, and often better hotel value.</p>
                </div>
                <div className="bg-cream rounded-xl p-5 border border-ink/5">
                  <p className="font-semibold text-ink mb-2">July and August</p>
                  <p className="text-sm text-ink/60 leading-relaxed">Excellent weather, peak crowds. Book hotels and drivers early, and expect traffic around the south.</p>
                </div>
                <div className="bg-cream rounded-xl p-5 border border-ink/5">
                  <p className="font-semibold text-ink mb-2">November to March</p>
                  <p className="text-sm text-ink/60 leading-relaxed">Humid, greener, cheaper. Rain often comes in heavy bursts, but ocean visibility and some outdoor plans suffer.</p>
                </div>
              </div>
              <p className="text-ink/70 mb-10 leading-relaxed">
                My honest pick is June: bright days, active waterfalls, west-coast surf, and fewer families than late July. Christmas and New Year are festive but busy, expensive, and wetter. If your dates are fixed, don’t panic — Bali rarely rains nonstop for a week; it just punishes rigid outdoor schedules.
              </p>

              <h2 className="text-3xl font-semibold font-display mb-6 mt-14">The things actually worth doing</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold font-display mb-2 text-primary">1. Tegalalang Rice Terraces at sunrise</h3>
                  <p className="text-ink/70 leading-relaxed">
                    Arrive before 7am and you share the terraces with farmers instead of tour groups. The light is better, the heat is manageable, and small entrance donations are still minor compared with the cost of reaching them. Skip the overpriced swings unless the photo genuinely matters to you.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold font-display mb-2 text-primary">2. Uluwatu Temple and the Kecak fire dance</h3>
                  <p className="text-ink/70 leading-relaxed">
                    The clifftop setting is genuinely spectacular. Badung Regency lists foreign adult entry at IDR 60,000, with the sunset Kecak performance a separate IDR 150,000 ticket. Arrive early in high season, wear the provided sarong, and zip away glasses and phones — the monkeys are quick, organized, and completely unimpressed by tourists.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold font-display mb-2 text-primary">3. Mount Batur sunrise trek</h3>
                  <p className="text-ink/70 leading-relaxed">
                    A 2am pickup, a steep two-hour climb, and sunrise over a volcanic crater lake. It is crowded, and guides are effectively mandatory at the trailheads. Shared tours commonly sit around IDR 400,000-600,000 per person with pickup, breakfast, guide, and permit. Jeep sunrise trips are easier but less peaceful.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold font-display mb-2 text-primary">4. Nusa Penida, with realistic expectations</h3>
                  <p className="text-ink/70 leading-relaxed">
                    Kelingking Beach really does look like the photos, and the roads really are rough. Take the fast boat from Sanur, arrange a local driver, and choose two or three stops instead of circling the island. Overnighting beats the frantic day-trip version.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold font-display mb-2 text-primary">5. Tirta Empul water temple</h3>
                  <p className="text-ink/70 leading-relaxed">
                    This is one of the few major Balinese temples where respectful visitors can participate rather than simply observe. Bring a change of clothes, rent or wear the proper sarong, and follow the ritual order slowly. It feels far more meaningful when it is not treated as a photo sprint.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold font-display mb-2 text-primary">6. A beginner surf lesson</h3>
                  <p className="text-ink/70 leading-relaxed">
                    Bali remains one of the cheapest places to learn surfing. Expect roughly $25-35 for a private two-hour lesson with board and rashguard, especially around Kuta or Batu Bolong. Choose a sandy beach break, ask about currents, and don’t let enthusiasm put you over a reef on day one.
                  </p>
                </div>
              </div>

              <h2 className="text-3xl font-semibold font-display mb-6 mt-14">What Bali costs in 2027</h2>
              <p className="text-ink/70 mb-6 leading-relaxed">
                These are planning ranges, not guarantees. They assume two people sharing a room, exclude international flights, and use rounded US dollar equivalents because the rupiah moves. Your biggest cost levers are accommodation style, cafe-versus-warung eating, and how often you hire a driver.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-ink/10">
                      <th className="py-3 pr-4 font-semibold text-ink text-sm uppercase tracking-wider">Style</th>
                      <th className="py-3 pr-4 font-semibold text-ink text-sm uppercase tracking-wider">Per person/day</th>
                      <th className="py-3 font-semibold text-ink text-sm uppercase tracking-wider">What that realistically means</th>
                    </tr>
                  </thead>
                  <tbody className="text-ink/70">
                    <tr className="border-b border-ink/5">
                      <td className="py-4 pr-4 font-semibold text-ink">Backpacker</td>
                      <td className="py-4 pr-4">$35 – 60</td>
                      <td className="py-4">Simple guesthouse or hostel, warung meals, scooter or occasional ride-hailing, selective paid activities</td>
                    </tr>
                    <tr className="border-b border-ink/5">
                      <td className="py-4 pr-4 font-semibold text-ink">Mid-range</td>
                      <td className="py-4 pr-4">$90 – 150</td>
                      <td className="py-4">Boutique hotel with pool, mixed local and restaurant meals, private driver on sightseeing days</td>
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-ink">Comfort/luxury</td>
                      <td className="py-4 pr-4">$250+</td>
                      <td className="py-4">Private-pool villa or resort, beach clubs, spas, private guides, premium dining</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-ink/70 mt-6 leading-relaxed">
                Anchor prices help. A warung plate of nasi goreng often costs IDR 25,000-50,000, while cafe brunch with coffee can be IDR 120,000-180,000. A full-day private driver commonly lands around IDR 550,000-1,000,000. Restaurants and beach clubs often add 15-21% tax and service, so menu prices are not always final.
              </p>
              <p className="text-ink/70 mb-10 leading-relaxed">
                Two fixed arrival costs catch people out. Most eligible visitors pay IDR 500,000 for Indonesia’s visa on arrival, and Bali charges a separate IDR 150,000 tourist levy. Flights are the other lever: if fares look painful, use a <Link href="/blog/how-to-find-cheap-flights-to-anywhere" className="text-primary font-semibold hover:underline">flexible-date flight search workflow</Link> before committing to hotel dates.
              </p>

              <h2 className="text-3xl font-semibold font-display mb-6 mt-14">Bali itinerary: 3, 5, or 7 days</h2>
              <div className="space-y-4">
                {[
                  ['Day 1', 'Arrive, then Ubud', 'Land at DPS, pay attention to visa and levy steps, transfer to Ubud, eat early, sleep properly. Do not schedule a sunrise trek for the first morning.'],
                  ['Day 2', 'Ubud culture', 'Tirta Empul early, coffee overlooking the valley, Sacred Monkey Forest or a craft village, then a massage before dinner.'],
                  ['Day 3', 'Rice terraces or Sidemen', 'Tegalalang at sunrise. Short-trip travelers transfer south afterward; slower trips can continue to Sidemen for quiet rice-field views.'],
                  ['Days 4–5', 'Uluwatu', 'Cliff beaches, Padang Padang or Bingin, Uluwatu Temple, and the Kecak dance at sunset. Keep one unplanned half-day for weather or surf.'],
                  ['Day 6', 'Choose your big adventure', 'Mount Batur if you want the volcano, Nusa Penida if you want coastline, or a surf lesson if the trip needs a slower day.'],
                  ['Day 7', 'Seminyak and departure', 'Beach walk, shopping, final sunset dinner, then the airport. Leave a generous buffer — southern traffic can turn a short drive into an hour.'],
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
              <p className="text-ink/70 mt-6 mb-10 leading-relaxed">
                Only have three days? Pick either Ubud plus one coast or Uluwatu plus one cultural day. Five days works as two nights Ubud and three on the coast; ten adds Sidemen, Amed, or Nusa Penida. Comparing islands with mainland Southeast Asia? Our <Link href="/blog/thailand-travel-guide" className="text-primary font-semibold hover:underline">Thailand itinerary and cost guide</Link> is easier for city-plus-beach variety, while Bali is stronger for compact culture and scenery.
              </p>

              <h2 className="text-3xl font-semibold font-display mb-6 mt-14">Getting around without losing half the trip</h2>
              <p className="text-ink/70 mb-4 leading-relaxed">
                Bali’s distances look small and behave large. A 25-kilometer transfer can take 90 minutes when the southern roads clog. Group activities geographically: do Ubud sights from Ubud, Bukit beaches from Uluwatu, and avoid returning to the same corridor every day. That one decision saves more time than any shortcut.
              </p>
              <p className="text-ink/70 mb-10 leading-relaxed">
                Scooters cost only about IDR 70,000-100,000 per day, but they are cheap for a reason: you carry the risk. Indonesian law expects the correct license and an international driving permit, and many insurance policies exclude riders without both. If that is not you, use Grab or Gojek inside towns and hire a driver for cross-island days. It costs more upfront and less in stress, road risk, and negotiations.
              </p>

              <h2 className="text-3xl font-semibold font-display mb-6 mt-14">Practical tips that matter</h2>
              <ul className="space-y-3 text-ink/70">
                <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Visa:</strong> check the <a href="https://evisa.imigrasi.go.id/front/info/evoa" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">official Indonesian e-VOA portal</a> before departure. The standard visa on arrival is IDR 500,000 for 30 days and can generally be extended once; your passport needs six months of validity and you should carry proof of onward travel.</span></li>
                <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Tourist levy:</strong> pay the IDR 150,000 Bali levy through the <a href="https://lovebali.baliprov.go.id/home" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">official Love Bali system</a> before arrival or at approved payment points. Avoid lookalike third-party sites charging inflated service fees.</span></li>
                <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Money:</strong> use ATMs inside bank branches or busy convenience stores, never isolated street machines. Keep small bills for temple donations, parking, and local warungs.</span></li>
                <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Temple etiquette:</strong> wear the sarong, follow signs, and never climb on shrines for a photo. Sacred spaces are working religious sites first and attractions second.</span></li>
                <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Water and heat:</strong> don’t drink tap water. Refill where possible, carry electrolytes on long trekking days, and start outdoor sights early.</span></li>
                <li className="flex gap-3"><span className="text-accent font-bold">→</span><span><strong className="text-ink">Insurance:</strong> check scooter, trekking, and medical-evacuation coverage before you arrive. The cheapest policy is not cheap if it excludes the way you actually travel.</span></li>
              </ul>

              {/* Store cross-link */}
              <div className="mt-12 bg-sand rounded-2xl p-8">
                <h3 className="text-xl font-semibold font-display mb-2">Packing for Bali?</h3>
                <p className="text-ink/60 text-[15px] mb-5">
                  A universal adapter, reef-safe sunscreen, a dry bag, and a packable daypack cover most of what travelers forget. We keep the practical gear list in our travel store.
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
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                <div className="rounded-2xl bg-ink p-6 text-white">
                  <h2 className="text-lg font-bold">Plan this Bali trip</h2>
                  <p className="mt-2 text-sm text-white/70">
                    Compare flights and hotels, then use a specialist if you want the route sequenced properly.
                  </p>
                  <div className="mt-4 space-y-2">
                    <Link href="/flights" className="block rounded-full bg-white px-4 py-2.5 text-center text-sm font-semibold text-ink hover:shadow-lg transition-all">
                      Search flights to DPS
                    </Link>
                    <a href={bookingUrl} target="_blank" rel="noopener noreferrer sponsored" className="block rounded-full bg-white/10 border border-white/25 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-white/20 transition-all">
                      Compare Bali hotels
                    </a>
                    <a href="tel:+18449667866" className="block rounded-full bg-white/10 border border-white/25 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-white/20 transition-all">
                      Call +1 (844) 966-7866
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl bg-cream border border-ink/5 p-6">
                  <h2 className="text-lg font-bold text-ink">Keep planning</h2>
                  <div className="mt-4 space-y-4">
                    <Link href="/blog/best-hotels-in-bali" className="group block">
                      <p className="font-semibold text-ink group-hover:text-primary transition-colors">Best hotels in Bali</p>
                      <p className="text-sm text-ink/55">Area-by-area picks across budget tiers</p>
                    </Link>
                    <Link href="/blog/how-to-find-cheap-flights-to-anywhere" className="group block">
                      <p className="font-semibold text-ink group-hover:text-primary transition-colors">How to find cheap flights</p>
                      <p className="text-sm text-ink/55">The flexible-search workflow that works</p>
                    </Link>
                    <Link href="/blog/thailand-travel-guide" className="group block">
                      <p className="font-semibold text-ink group-hover:text-primary transition-colors">Thailand travel guide</p>
                      <p className="text-sm text-ink/55">Costs and itineraries if you’re comparing Asia trips</p>
                    </Link>
                    <Link href="/store" className="group block">
                      <p className="font-semibold text-ink group-hover:text-primary transition-colors">Travel gear store</p>
                      <p className="text-sm text-ink/55">Adapters, organizers, and long-haul essentials</p>
                    </Link>
                  </div>
                </div>

                <div className="rounded-2xl border border-accent/30 bg-sand p-6">
                  <p className="eyebrow mb-3">2027 note</p>
                  <p className="text-sm text-ink/65 leading-relaxed">
                    Entry rules, ticket fees, and local transport prices can change. Recheck official Indonesian immigration and Love Bali pages in the week before departure.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Deal alert capture */}
      <section className="py-12 bg-gradient-accent text-white">
        <div className="container-custom">
          <TicketsCTA city="bali" />
          <DealAlert destination="Bali" />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-ink text-white">
        <div className="container-custom text-center">
          <p className="eyebrow !text-accent mb-4">Start planning</p>
          <h2 className="text-3xl md:text-4xl font-semibold font-display mb-4">Ready to build your Bali itinerary?</h2>
          <p className="text-white/60 mb-8 font-light">Compare flights and hotels in one place — or let a travel specialist help you sequence the island without the traffic mistakes.</p>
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
