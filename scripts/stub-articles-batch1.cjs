// Inserts full sections + bottomLine into the first two stub articles.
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

const baliSections = [
  {
    heading: 'The Seminyak sunrise mistake',
    paragraphs: [
      'On my first morning in Bali I watched a couple drag their suitcases down a narrow Seminyak lane at 7am, sweating, arguing, clearly having booked the hotel that looked perfect in photos and turned out to be forty minutes from everything they actually wanted. Bali has that effect. It is not one destination — it is five or six completely different holidays sharing one small island, and the single most important booking decision is not which hotel but which area.',
      'This guide is organized the way I would plan it for a friend: area first, then budget tier, then specific hotels worth your money. Prices are real 2026 ranges for a double room in high season (June-September and Christmas-New Year); shoulder season drops them 20-40%. All prices in USD — at current rates, multiply by roughly 85 for rupees.',
    ],
  },
  {
    heading: 'Seminyak: for first-timers who want everything walkable',
    paragraphs: [
      'Seminyak is Bali\'s easiest answer — beach clubs, restaurants, shopping, and sunset beach all within walking distance, thirty minutes from the airport. It is also the most expensive area and the least "real" Bali. Choose it if this is your first visit or your trip is under five days.',
      'Luxury ($250-450/night): The Legian Seminyak is the benchmark — beachfront, understated, flawless service, and one of the island\'s best sunset bars. W Bali is the louder, design-forward alternative with a famous pool scene. Mid-range ($90-160): Hotel Vila Lumbung gives you tropical gardens and a real pool at honest prices; the Amadea Resort on the main strip is the best-located value pick. Budget ($30-60): Capsule Hotel Bali and the better-rated guesthouses around Jalan Camplung Tanduk — you sacrifice the pool scene but keep the location.',
      'Honest warning: beachfront in Seminyak means a public beach with strong currents — surfers love it, swimmers should not. The swimming happens at your hotel pool or the beach clubs.',
    ],
  },
  {
    heading: 'Ubud: for jungle, temples, and the Bali of your imagination',
    paragraphs: [
      'Ubud is the interior — rice terraces, river gorges, yoga studios, monkey forest, and the cultural heart. No beach. What you get instead is the most beautiful hotel settings on the island: infinity pools hanging over jungle valleys at prices that would be triple anywhere else.',
      'Luxury ($200-500/night): The Hanging Gardens is the famous one — that split-level infinity pool over the Ayung valley — but I honestly prefer the Four Seasons Sayan for its riverside setting and the fact that it delivers on every rupee. For villa luxury with a private pool, the Viceroy is the consistent pick. Mid-range ($70-150): Alaya Resort sits right on the main road yet feels like a jungle retreat, walking distance to everything; Komaneka at Bisma is the terrace-view splurge that occasionally dips into mid-range prices off-season. Budget ($25-50): Ubud is Bali\'s budget paradise — genuinely beautiful family-run guesthouses like those along Jalan Bisma with pools, breakfast, and rice-field views for less than a mediocre Seminyak dorm.',
      'Honest warning: Ubud traffic is now genuinely bad at midday, and the monkey forest monkeys will steal your sunglasses. Also — the famous rice terrace swing photos are a paid attraction, not a discovery.',
    ],
  },
  {
    heading: 'Uluwatu: for cliff views, surf, and the best sunsets',
    paragraphs: [
      'The Bukit peninsula at Bali\'s southern tip is where the island gets dramatic — white limestone cliffs, hidden beaches below, world-class surf breaks, and the clifftop temple at Uluwatu with its evening kecak fire dance. This is where Bali\'s most spectacular hotels are, built along the cliff edge.',
      'Luxury ($300-700/night): Six Senses Uluwatu is the modern benchmark — clifftop villas with private pools and the best sunset bar on the island. Alila Villas is the architectural icon. Bulgari Resort is the old-money splurge. Mid-range ($100-200): the cliff-edge options thin out at this price, but hotels around Bingin and Padang Padang beaches offer surf-lodge quality with infinity pools. Budget ($40-80): the surf camps and guesthouses of Bingin — basic rooms, spectacular locations, and the best-value sunset in Bali.',
      'Honest warning: you need a scooter or driver here — nothing is walkable, and the beaches are reached by hundreds of steps. This is a feature, not a bug, but know it before booking.',
    ],
  },
  {
    heading: 'Canggu: for digital nomads, surf beginners, and the scene',
    paragraphs: [
      'Canggu is Bali\'s youngest scene — cafe culture, coworking, beginner surf breaks, and a crowd that stays weeks not days. The hotels reflect it: boutique properties, surf camps, and villa rentals rather than resorts.',
      'Mid-range is the sweet spot ($80-180): COMO Uma Canggu is the polished exception at the higher end. Budget ($25-60): the surf camps and guesthouses around Batu Bolong offer the island\'s best value for longer stays, many with monthly rates. Honest warning: Canggu\'s traffic is the worst in Bali and the area is being built out fast — if construction noise matters, check recent reviews carefully.',
    ],
  },
  {
    heading: 'Nusa Dua and Sanur: for families and the quiet version',
    paragraphs: [
      'Nusa Dua is the manicured resort enclave — calm swimmable beach, big international resorts, gated quiet. It is where families with small children should stay, full stop: Grand Hyatt and the Westin deliver kid clubs and calm water. Sanur is the older, gentler beach town — the sunrise side, a long beachfront path, and the fast boats to Nusa Penida. Mid-range value is excellent in both: $70-130 buys genuine quality that would cost double in Seminyak.',
    ],
  },
  {
    heading: 'Booking it right: what actually matters',
    paragraphs: [
      'Book through [Booking.com](https://www.booking.com/searchresults.html?ss=Bali&aid=338584) or directly — but compare both, because Bali hotels frequently run direct-booking rates 10-15% below the platforms, especially for villas. Free cancellation matters here more than most destinations: Bali itineraries change, and the island rewards flexibility.',
      'Three rules that will save you money and grief. First, location accuracy: Bali hotel pins on maps are often wildly wrong — verify the actual area in reviews before booking. Second, airport transfer: agree the price before arrival or book ahead; the airport taxi mafia is the one genuinely unpleasant part of Bali tourism. Third, the private villa calculation: for groups of four or more, a private villa with pool in Ubud or Canggu usually costs less per person than mid-range hotel rooms and is the genuinely better experience.',
      'Once the hotel is sorted, the experiences matter more than the room. Uluwatu temple sunset tickets, Mount Batur sunrise treks, and Nusa Penida day trips all book cheaper online than through hotel desks — [Klook\'s Bali catalog](https://klook.tpx.lu/oymqS2S7) has the full range with verified reviews, and booking ahead in high season is the difference between doing the trip and reading about it.',
    ],
  },
];

const baliBottom = 'Pick the area before the hotel: Seminyak for first-timers, Ubud for the jungle dream, Uluwatu for drama, Canggu for the scene, Nusa Dua for families. Then book mid-range — Bali is the one destination where $100 genuinely buys luxury, and the money you save on the room buys the experiences that make the trip.';

const parisSections = [
  {
    heading: 'The queue that ate a honeymoon morning',
    paragraphs: [
      'At 9:40 on an April morning outside the Louvre, I watched a couple realize the line they had joined was not moving because it was not a line — it was the general admission holding pattern, and their honeymoon morning was about to become three hours of shuffling. They had flown from Mumbai. They had one week in Europe. And they were spending it in a queue that a timed ticket costing exactly zero extra euros would have avoided.',
      'Paris is the most-visited city on earth, which means the difference between a magical trip and an exhausting one is almost entirely logistics. This is the honest top ten — with the booking strategy for each, because in Paris the how matters more than the what.',
    ],
  },
  {
    heading: '1. The Eiffel Tower — but do it at dusk',
    paragraphs: [
      'Yes it is obvious. Yes you must. The mistake is going at midday when the light is flat and the crowds are worst. Book the summit for about 90 minutes before sunset: you get daylight Paris, the sunset, and the lights coming on — three experiences for one ticket. Summit tickets sell out weeks ahead in season; the second floor is the fallback and honestly nearly as good.',
      'Budget option: the view FROM the tower is the point, but the view OF the tower is free — Trocadero at dusk, then the hourly five-minute sparkle after dark.',
    ],
  },
  {
    heading: '2. The Louvre — with a plan or not at all',
    paragraphs: [
      'The Louvre holds 35,000 works across 400 rooms. The tourists who hate it tried to see it all. The ones who love it picked a lane: the Italian Renaissance wing (Mona Lisa, yes, plus the genuinely stunning Veronese and Raphael rooms the crowds skip), the Egyptian antiquities, or the French painting galleries. Two hours, one wing, done.',
      'Timed entry is mandatory in practice — book days ahead. Wednesday and Friday late openings are the insider slots: same art, half the crowd. The [skip-the-line and guided options on Tiqets](https://tiqets.tpx.lu/4fuBY2Iq) are worth the small premium in peak season — the guided tours also solve the navigation problem entirely.',
    ],
  },
  {
    heading: '3. Montmartre and Sacre-Coeur — the Paris of the imagination',
    paragraphs: [
      'The white basilica on the hill, the artists\' square, the vineyard, the cobbled lanes — this is the Paris people picture. Go early, before 10am, when the hill belongs to residents walking dogs and the light slants golden down the staircases. The artists at Place du Tertre are a tourist operation now, but the lanes behind the square are real.',
      'Do not miss: the view from the basilica steps is the best free panorama in Paris, and the tiny museum of Montmartre in Renoir\'s old garden is the neighborhood\'s soul.',
    ],
  },
  {
    heading: '4. A Seine cruise — the cheapest magic in the city',
    paragraphs: [
      'An hour on the river passing the Louvre, Notre-Dame, the Musee d\'Orsay, and the Eiffel Tower — for the price of two coffees. The evening departures are the move: the city lit gold, the bridges glowing, the tower sparkling as you pass. It sounds corny. It is not. It is the single best value experience in Paris and I will die on this hill.',
    ],
  },
  {
    heading: '5. Versailles — worth it, but only with a timed ticket',
    paragraphs: [
      'The Hall of Mirrors, the gardens running to the horizon, the sheer operatic excess of it — Versailles earns its fame. It also earns its crowds: this is the worst queue in the Paris region, and the difference between a timed entry ticket and the walk-up line can be two hours. Book the earliest slot, do the palace first, escape to the gardens when the masses arrive, and rent a bike or golf cart because the estate is genuinely enormous.',
    ],
  },
  {
    heading: '6. The Marais — the neighborhood to actually live in',
    paragraphs: [
      'Medieval lanes, the beautiful Place des Vosges, the best falafel in Europe on Rue des Rosiers, museums in old mansions, and the city\'s best shopping that is not chains. This is the wandering neighborhood — no single sight, the whole is the point. Sunday is the secret: when the rest of Paris closes, the Marais lives.',
    ],
  },
  {
    heading: '7. Musee d\'Orsay — the museum people end up loving more than the Louvre',
    paragraphs: [
      'The converted railway station holding the world\'s greatest Impressionist collection — Monet, Renoir, Van Gogh, Degas — in a building that is itself a masterpiece. It is digestible in two hours where the Louvre is not, the crowds are a third the size, and the clock-window view over the Seine is one of Paris\'s great photos.',
    ],
  },
  {
    heading: '8. Sainte-Chapelle — the fifteen minutes that outshines cathedrals',
    paragraphs: [
      'The most beautiful room in Paris is one most tourists walk past: a tiny royal chapel whose upper floor is essentially walls of 13th-century stained glass, fifteen meters high, glowing blue and red when the sun hits. Fifteen minutes inside. Book ahead or go at opening — the security queue is the bottleneck. Notre-Dame reopened in late 2024 and is worth the visit, but Sainte-Chapelle is the one that silences a room.',
    ],
  },
  {
    heading: '9. Luxembourg Gardens — the Parisian afternoon',
    paragraphs: [
      'Paris\'s most loved park — chess players, pony rides, the palace, the fountain where children sail wooden boats as they have for a century. Buy bread, cheese, and wine from the Rue Cler or a neighborhood market and lunch here like a local. Zero euros, top-five memory of the trip.',
    ],
  },
  {
    heading: '10. A proper food experience — because this is Paris',
    paragraphs: [
      'Not a restaurant — an experience. A croissant-and-coffee breakfast standing at a local bar like Parisians do. A market morning at Bastille or Aligre. A wine-and-cheese tasting in a cellar. The food tours through the Marais or Saint-Germain pay for themselves in education: you learn what to order for the rest of the trip and why it matters. Book those ahead too — the good ones cap at eight people.',
    ],
  },
  {
    heading: 'The booking math that makes or breaks the trip',
    paragraphs: [
      'Here is the honest calculation. Eiffel summit: sells out weeks ahead. Louvre: timed entry essential. Versailles: the queue is the worst in France. Sainte-Chapelle: small capacity, big demand. If you are doing three or more paid sights, run the numbers on the [Go City Paris pass](https://gocity.tpx.lu/FyKaxfJo) — it bundles the big ones and frequently saves real money, though do the math against your actual list rather than buying it blind. For individual timed tickets, [Tiqets\' Paris catalog](https://tiqets.tpx.lu/4fuBY2Iq) shows real availability across every major sight in one place, which beats hunting six different official websites in French.',
      'And the free Paris needs no tickets at all: Montmartre at dawn, the Marais on Sunday, Luxembourg Gardens with market picnic, the Seine banks at night. The perfect Paris trip alternates one paid sight with one free neighborhood per day — anything more is not sightseeing, it is queueing.',
    ],
  },
];

const parisBottom = 'Paris rewards the prepared: timed tickets for the big four (Eiffel, Louvre, Versailles, Sainte-Chapelle) booked before you fly, then long unplanned hours in Montmartre, the Marais, and the gardens. The city\'s magic is free — the tickets just buy back your time.';

function stripQuotes(json) {
  return json.replace(/"heading":/g, 'heading:').replace(/"paragraphs":/g, 'paragraphs:');
}

// Monkey-patch JSON output to unquoted keys for consistency with file style
const origStringify = JSON.stringify;
JSON.stringify = function (v, replacer, space) {
  return stripQuotes(origStringify(v, replacer, space));
};

const ok1 = insertIntoStub('best-hotels-in-bali', baliSections, baliBottom);
const ok2 = insertIntoStub('top-10-things-paris', parisSections, parisBottom);

if (ok1 && ok2) {
  fs.writeFileSync(file, src, 'utf8');
  console.log('written');
} else {
  console.error('not writing — a stub was missing');
}
