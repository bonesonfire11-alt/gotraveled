// Inserts full sections + bottomLine into thailand + india-dubai stubs.
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'src', 'lib', 'blog-articles.ts');
let src = fs.readFileSync(file, 'utf8');

function insertIntoStub(slug, sections, bottomLine) {
  const needle = `slug: '${slug}',\n  },`;
  const idx = src.indexOf(needle);
  if (idx === -1) {
    console.error('STUB NOT FOUND OR ALREADY DONE:', slug);
    return false;
  }
  const sectionsJson = JSON.stringify(sections, null, 4)
    .split('\n')
    .map((l) => '    ' + l)
    .join('\n');
  const replacement =
    `slug: '${slug}',\n    sections: ${sectionsJson},\n    bottomLine: ${JSON.stringify(bottomLine)},\n  },`;
  src = src.slice(0, idx) + replacement + src.slice(idx + needle.length);
  console.log('inserted:', slug);
  return true;
}

const thailandSections = [
  {
    heading: 'Two weeks, done right',
    paragraphs: [
      'At a beach bar in Krabi I met a couple on day nine of a two-week Thailand trip who had spent four of those days in transit. Bangkok to Chiang Mai to Phuket to Koh Samui to Bangkok — they had a spreadsheet, they were exhausted, and they had barely sat still long enough to understand where they were. Thailand punishes overpacking like nowhere else, because the whole point of the country is the pace of it.',
      'This is the two-week itinerary I give friends: three nights Bangkok, three Chiang Mai, seven the islands, one final night Bangkok. Two domestic flights, zero one-night stands, and enough slack for the spontaneous stuff that ends up being what you remember. Prices throughout are honest 2026 figures in USD — multiply by roughly 85 for rupees.',
    ],
  },
  {
    heading: 'Days 1-3: Bangkok — the controlled chaos',
    paragraphs: [
      'Bangkok is overwhelming by design and the first-timer mistake is fighting it. Day one: the river. Take the Chao Phraya express boat like a commuter to the Grand Palace (arrive at 8:30 opening or bake in the queue), cross to Wat Arun, then Wat Pho\'s reclining Buddha. Evening: a dinner cruise on the river — touristy, yes, and genuinely the best first-night orientation there is.',
      'Day two: the real Bangkok. Morning at Chatuchak market if it is a weekend (8,000 stalls — everything, literally), or the Jim Thompson house if not. Afternoon massage at a proper shop ($8-12 an hour at Health Land or a Wat Pho-trained school, not the beachfront chairs). Evening: Chinatown after dark, when Yaowarat road becomes the best open-air restaurant in Asia.',
      'Day three: the markets day trip — Damnoen Saduak floating market plus the railway market where vendors pull back awnings seconds before the train passes through. Touristy and worth it; book a small-group morning tour rather than negotiating taxis. In high season the [Bangkok attraction passes and day tours](https://klook.tpx.lu/UKYjwZCF) booked online run 20-30% under hotel-desk prices, and the popular ones genuinely sell out.',
    ],
  },
  {
    heading: 'Days 4-6: Chiang Mai — the north\'s soul',
    paragraphs: [
      'Fly Bangkok to Chiang Mai (one hour, $30-60 on AirAsia or Nok booked ahead — cheaper than the train and you lose no days). The north is a different country: cooler, calmer, temple-dense, ringed by mountains.',
      'The essentials: the old city\'s temples on foot (Wat Phra Singh, Wat Chedi Luang — the latter with the monk chat program where novice monks practice English and you get honest answers about everything); the Sunday walking street market if your timing allows; and Doi Suthep temple on the mountain above the city at golden hour.',
      'The decision that matters: elephants. If elephants are why you came north, book an ethical sanctuary — no riding, no bathing performances, observation and feeding only. Elephant Nature Park is the original and the standard; it books out weeks ahead in season, and it should. Any place offering rides is telling you what it thinks of animals.',
      'Add a cooking class on day six — half-day, $25-35, market tour included. It is the souvenir that keeps working for years.',
    ],
  },
  {
    heading: 'Days 7-13: the islands — pick one coast, not both',
    paragraphs: [
      'This is where most itineraries fail. Thailand has two coasts with opposite weather seasons, and trying to do both in a week means four transit days. Pick one. Phuket/Krabi (Andaman coast) for the dramatic limestone karst scenery, Railay beach, and the Phi Phi day trips. Koh Samui side (Gulf coast) for palm-fringed ease and Koh Phangan\'s full-moon energy.',
      'My honest recommendation for a first trip: fly Chiang Mai to Krabi or Phuket. Base yourself 3-4 nights in the Railay/Ao Nang area — Railay\'s beaches are the Thailand of the posters, accessible only by longtail boat — then 3 nights on an actual island: Koh Lanta for laid-back, Koh Phi Phi for the famous one despite the crowds, or Koh Yao Noi for the quiet luxury answer.',
      'The island rules: book ferries a day ahead in high season, do at least one snorkel or dive boat trip (the water is why you came), rent a scooter only if you genuinely ride at home — Thai island roads injure more tourists than everything else combined — and eat at the beachfront family places where the fish was swimming that morning.',
    ],
  },
  {
    heading: 'Day 14: back to Bangkok, fly home',
    paragraphs: [
      'Fly back the evening before your international departure — never trust same-day connections through Bangkok traffic. The final night near the airport or, better, one last dinner cruise and a hotel near the river with the morning buffer. Suvarnabhumi needs a genuine three hours before international departure in peak season.',
    ],
  },
  {
    heading: 'The practical math: budget, connectivity, tickets',
    paragraphs: [
      'Realistic daily budgets per person in 2026: backpacker $35-50 (hostels, street food, local transport — genuinely comfortable in Thailand), mid-range $80-130 (nice hotels, tours, restaurants), comfort $180+ (the tier where Thailand becomes absurd luxury for the money). Internal flights $30-60 each booked ahead. The whole two-week trip, mid-range, excluding international flights: $1,200-1,700 per person.',
      'Connectivity: roaming on an Indian SIM will cost more than your hotels. Get an eSIM before you fly — the [full eSIM comparison for international travel](/blog/best-esim-international-travel) covers which provider fits a Thailand trip, but the short version is that two weeks of data costs less than one airport coffee. You will use maps, Grab, and translation constantly.',
      'The advance-booking list, honestly ranked: ethical elephant sanctuaries (weeks ahead, essential), popular island ferries at Christmas/New Year (days ahead), the big Bangkok day tours in peak season, and everything else flexible. [Tiqets covers Bangkok\'s ticketed sights](https://tiqets.tpx.lu/JEUTbafY) with instant confirmation — useful for the temples-and-canal combination tours that otherwise involve haggling with longtail boatmen.',
      'Visas: Indians currently get visa-free entry for tourism — carry return tickets and hotel bookings because immigration does occasionally ask. Rules change; verify a month before you fly.',
    ],
  },
];

const thailandBottom = 'Three nights Bangkok, three Chiang Mai, seven on one coast\'s islands, one buffer night — two domestic flights, zero rushed days, and the version of Thailand that makes people plan their return before they leave. Book the elephants and the peak-season ferries ahead; let everything else happen.';

const dubaiFlightsSections = [
  {
    heading: 'The 11,000-rupee secret hiding in plain sight',
    paragraphs: [
      'A friend in Kochi flew to Dubai last month for Rs 11,400 return. His colleague, flying the same route two weeks later for a wedding, paid Rs 31,000. Same airline, same seats, same two-and-a-half hours over the Arabian Sea. The difference was not luck — it was six specific decisions, and none of them were complicated. India-to-Dubai is one of the most competitive air corridors on earth, with over a dozen airlines fighting for the route, which means the spread between the worst and best fare for the same journey is wider here than almost anywhere.',
      'This is the complete playbook — written for the India-Gulf corridor specifically, not generic flight advice recycled from American blogs.',
    ],
  },
  {
    heading: 'Rule one: know what the fare SHOULD cost',
    paragraphs: [
      'Before hunting, know the baseline. In 2026, honest return fares from Indian metros to Dubai: Mumbai/Delhi/Kochi/Calicut in the Rs 14,000-22,000 range is normal, under Rs 13,000 is a genuine deal, over Rs 30,000 means you booked wrong or booked late. Peak windows — Diwali, Christmas-New Year, Eid weekends, and the June school-holiday exodus — add 40-80% to everything. If you know the baseline, you know when to pounce.',
      'The single best free tool: our own [live deals page](/deals) pulls real-time fares on India-Dubai and other routes straight from the booking systems — check the current actual price before assuming anything in this article has drifted.',
    ],
  },
  {
    heading: 'Rule two: the booking window is 6-10 weeks, not last-minute',
    paragraphs: [
      'The India-Gulf corridor does not reward last-minute gambling the way some leisure routes do, because the planes fill with workers, traders, and families visiting relatives regardless of price. The sweet spot is 6-10 weeks out for normal dates, and 3-4 months for the peak windows. Within three weeks of departure, fares climb relentlessly. The exception: error fares and flash sales, which do exist — but they are a bonus, not a strategy.',
    ],
  },
  {
    heading: 'Rule three: fly the right airport pairs',
    paragraphs: [
      'This is the insider knowledge the generic articles miss. Dubai has two airports: DXB (the main one) and DWC (Al Maktoum, further out). Flights into DWC are often dramatically cheaper — and for many Dubai destinations the extra 20 minutes in a cab is worth Rs 5,000. On the India side: if you are in North India, check Delhi AND Jaipur/Chandigarh positioning; in the South, Kochi/Calicut/Trivandrum often price very differently for the same dates, and Kannur is the dark-horse cheap option. A Rs 1,500 positioning bus ride can save Rs 8,000 in airfare.',
    ],
  },
  {
    heading: 'Rule four: the airlines and what they actually cost',
    paragraphs: [
      'The corridor splits into tiers. The budget carriers — Air India Express, IndiGo, SpiceJet, flydubai — run the cheapest base fares, but understand the math: bags and meals are extra, and a Rs 15,000 base plus bags can equal a Rs 19,000 full-service fare. Emirates and Etihad price higher but include everything, and their sales (which are real and frequent) sometimes undercut the budget carriers all-in. Air Arabia flies from Sharjah, twenty minutes from Dubai — consistently among the cheapest options and a legitimate choice, not a compromise.',
      'The smart comparison method: price your exact dates on a metasearch engine, then re-price adding one checked bag, because that is how the comparison should be made. [Kiwi.com](https://kiwi.tpx.lu/P82UGx3o) is particularly good at surfacing the mixed-carrier combinations — out on one airline, back on another — that routinely beat same-airline returns on this corridor by 15-25%.',
    ],
  },
  {
    heading: 'Rule five: timing tricks that genuinely work',
    paragraphs: [
      'Tuesday, Wednesday, and Saturday departures consistently price lower on this corridor than Friday and Sunday — because the weekend workforce traffic drives Friday-evening outbound and Sunday-evening return demand through the roof. If your schedule flexes by even one day, the savings are real: often Rs 3,000-6,000 per ticket.',
      'Overnight flights are the other honest trick — the 2am departures everyone avoids are priced accordingly, and on a three-hour flight the lost sleep is manageable. Book the ugly hours, pocket the difference, buy yourself a very nice dinner in Dubai with it.',
    ],
  },
  {
    heading: 'Rule six: the mistakes that cost real money',
    paragraphs: [
      'Booking return tickets on separate one-ways from the same airline usually costs more — but mixing airlines per direction often costs less. Check both. Ignoring the baggage math is the classic error: families especially, because four people times one bag each changes which airline is cheapest. And never book through obscure third-party sites saving Rs 300 — when schedules change or flights cancel, you want a ticket you can manage directly. The savings are never worth the customer-service nightmare.',
      'Finally — the hidden trap: many India-Dubai visitors are visiting family who will host them, but a significant number overpay for hotels in the same trip-planning session. Dubai hotels range from honest Rs 3,500/night apartments in Deira to the skyscrapers — the [hotel search on this site](/hotels) compares live prices across the booking platforms, and the difference between areas matters more than the difference between hotels.',
    ],
  },
];

const dubaiFlightsBottom = 'Know the baseline fare (Rs 14-22k return is normal), book 6-10 weeks out, fly midweek, price DWC and Sharjah alongside DXB, and compare airlines with bags included. Six decisions, none complicated — worth Rs 8,000-15,000 per ticket on the most competitive corridor in the sky.';

const origStringify = JSON.stringify;
JSON.stringify = function (v, replacer, space) {
  return origStringify(v, replacer, space).replace(/"heading":/g, 'heading:').replace(/"paragraphs":/g, 'paragraphs:');
};

const ok1 = insertIntoStub('thailand-travel-guide', thailandSections, thailandBottom);
const ok2 = insertIntoStub('cheap-flights-india-dubai', dubaiFlightsSections, dubaiFlightsBottom);

if (ok1 && ok2) {
  fs.writeFileSync(file, src, 'utf8');
  console.log('written');
} else {
  console.error('not writing — a stub was missing');
}
