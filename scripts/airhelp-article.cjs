const fs = require('fs');

const article = {
  slug: 'flight-delay-compensation-guide',
  title: 'Flight Delayed or Cancelled? You Might Be Owed $650 — Here Is How Flight Compensation Actually Works',
  excerpt: 'A plain-English guide to flight delay compensation: which laws actually pay you (EU261, UK261), which do not (looking at you, America), real payout amounts, the catch with claim services like AirHelp, and when to just do it yourself for free.',
  image: '/img/blog/flight-delay-compensation-guide.jpg',
  category: 'Travel Tips',
  date: 'December 29, 2026',
  readTime: '11 min',
  keywords: [
    'flight delay compensation',
    'EU261 compensation',
    'cancelled flight compensation',
    'airhelp review',
    'how to claim flight compensation',
    'flight compensation rules'
  ],
  sections: [
    {
      heading: 'The Frankfurt airport floor, 2am',
      paragraphs: [
        'Picture the scene, because if you fly enough you have lived it: your connecting flight is cancelled, the rebooking line is eighty people deep, the airport hotel vouchers ran out an hour ago, and the airline agent is saying the word "weather" like it is a magic spell that makes obligations disappear. You end up sleeping on the floor near gate B22 using your backpack as a pillow.',
        'Here is what most people in that line did not know: a chunk of them were owed €600 each. Not a voucher. Not airline miles. Cash, mandated by law, on top of the refund or rebooking. Airlines are not in a hurry to tell you this, and they count on you not knowing. Billions in compensation go unclaimed every year because passengers simply do not realize the money exists.',
        'This guide is the plain-English version of what the law actually says, what you are really owed, and how to collect it — including the honest math on whether services like [AirHelp](https://airhelp.tpx.lu/VgNuZO5E) are worth their fee or whether you should just claim it yourself.'
      ]
    },
    {
      heading: 'The one law that matters most: EU261',
      paragraphs: [
        'The heavyweight of passenger rights is European Regulation 261/2004 — universally called EU261. Despite the name, it applies to far more flights than you would expect.',
        '**It covers you if either of these is true:** your flight departs from any airport in the EU/EEA (plus the UK and Switzerland in practice), on any airline in the world. Or your flight arrives in the EU and is operated by a European airline. That second part catches people out — a New York to Paris flight on Air France is covered, but the same route on Delta is not, because Delta is not a European carrier.',
        'What it pays is fixed by law and based on distance, not on what your ticket cost. Even a $40 budget fare qualifies for the full amount:'
      ],
      list: [
        '€250 per person — flights up to 1,500 km (think London to Paris)',
        '€400 per person — flights of 1,500 to 3,500 km (think London to Athens)',
        '€600 per person — flights over 3,500 km (think New York to Rome, or London to Dubai on a European carrier)'
      ],
      afterList: [
        'Read that again if you fly with family. A family of four delayed on a long-haul flight is owed €2,400. Per direction, potentially.',
        '**When it pays out:** your flight arrives at your final destination 3 or more hours late, your flight is cancelled with less than 14 days notice, or you are denied boarding because the flight is overbooked. The key phrase is "arrives" — the clock is measured at your final destination when the aircraft doors open, not when you push back from the gate.',
        '**The escape hatch:** airlines do not pay for "extraordinary circumstances" — events genuinely outside their control. Real examples: severe weather, air traffic control strikes, bird strikes, security incidents. What does NOT count, despite what airlines will tell you: routine technical problems, crew shortages, the incoming aircraft arriving late because of the airline\'s own scheduling. Courts have ruled repeatedly that mechanical issues are part of normal airline operations. If an airline tells you "technical fault, no compensation," that is exactly the case where you usually ARE owed money.'
      ]
    },
    {
      heading: 'What about everywhere else?',
      paragraphs: [
        '**The UK** kept essentially the same rules after Brexit, converted to pounds: £220 / £350 / £520 on the same distance tiers. Functionally identical.',
        '**The United States — brace yourself.** There is no federal law requiring compensation for delays or cancellations. None. If your domestic US flight is delayed eight hours, the airline owes you nothing beyond either getting you there eventually or refunding you if you give up. The one exception: if you are bumped involuntarily from an overbooked flight, the DOT mandates real cash compensation — up to 400% of your one-way fare capped at $1,550 depending on how late you arrive. Everything else is airline goodwill, which is why US carriers hand out meal vouchers instead of money.',
        '**Canada** has the Air Passenger Protection Regulations — up to CAD $1,000 for delays within the airline\'s control, with similar extraordinary-circumstance exemptions.',
        '**India** has DGCA rules covering cancellations and denied boarding, though the amounts are modest and enforcement is inconsistent. For most other regions, compensation depends on the airline\'s own contract of carriage — which is a polite way of saying you are at their mercy.'
      ]
    },
    {
      heading: 'The part airlines hope you never learn',
      paragraphs: [
        'Compensation is not automatic. The law creates the right; it does not create the payment. You have to claim it, and airlines have refined the art of making that annoying. Common tactics, in rough order of frequency:',
        '**The ghost.** Your online claim form disappears into a queue that never answers. **The lowball.** An email offering a €100 voucher "as a gesture of goodwill" when the law says €600 cash — vouchers are not the legal entitlement, and accepting one can complicate your real claim. **The incorrect rejection.** A form letter citing extraordinary circumstances when the real cause was a routine technical fault. **The slow roll.** Responses timed just slowly enough that you assume it is hopeless and give up.',
        'None of this is conspiracy — it is just economics. Most passengers abandon valid claims within the first rejection. Persistence is the entire game.'
      ]
    },
    {
      heading: 'Three ways to actually claim — with honest math',
      paragraphs: [
        '**Option 1: Do it yourself — free.** Every airline has a claims process, usually a web form. State your flight number, date, what happened, and cite EU261 or the relevant regulation. Include your booking reference and boarding pass. If rejected, reply once citing the specific court precedents on technical faults. If rejected again, escalate to the national enforcement body (each EU country has one) or a small-claims court. Cost: $0. Time: a few hours spread over weeks or months. Success rate if you persist: genuinely high. This is the maximum-money route and the one I would encourage for a clear-cut case.',
        '**Option 2: Use a claim service like [AirHelp](https://airhelp.tpx.lu/VgNuZO5E) — the convenience tax.** You enter your flight details, sign over the claim, and they handle everything: the forms, the rejections, the escalation, the lawyers if needed. Their standard fee is 35% of the compensation, and in the roughly 3% of cases that require legal action there is an additional 15% legal fee. On a €600 claim with no legal action you receive about €390. With legal action, around €300. Cost: significant. Time: near zero. Value proposition: they do not get rejected and give up, because rejection is their entire business model. No win, no fee — if they collect nothing, you pay nothing.',
        '**Option 3: TravelPass / AirHelp+ memberships.** If you fly frequently, [AirHelp\'s membership tiers](https://airhelp.tpx.lu/VgNuZO5E) (from $49/year) reduce or eliminate the fee on future claims and bundle perks like lounge access during disruptions. Only worth it if you fly enough that a disruption claim is a when, not an if.'
      ]
    },
    {
      heading: 'Honest verdict: when each route makes sense',
      paragraphs: [
        'I will give it to you straight, including the part that is not great for affiliate commissions: **if your case is simple and you have the patience, claim it yourself.** A clean-cut cancellation with a clear timeline is a form and two follow-up emails. Keep the whole €600.',
        '**Use a claim service when:** the airline has already rejected you once and you are out of energy, when the case is messy (multi-leg itineraries, codeshares, connecting flights across carriers), when the claim is old and the paperwork is murky, or when your time is simply worth more than the €210 difference. There is also a psychological reality worth respecting: most people who say they will handle it themselves never actually send the second follow-up email. €390 collected beats €600 theoretical every single time.',
        'The genuinely important thing is the one almost nobody does: **check your past flights.** EU261 claims are valid for years after the fact — the exact limit varies by country, roughly 1 to 6 years, with 3 years being common. That cancelled Rome connection in 2024? That overnight delay in 2023? [Run them through a checker](https://airhelp.tpx.lu/VgNuZO5E) — it takes two minutes per flight and costs nothing to find out. People routinely discover they are sitting on four figures of unclaimed compensation.'
      ]
    },
    {
      heading: 'The paperwork that makes or breaks claims',
      paragraphs: [
        'Whatever route you choose, evidence is everything. The moment a disruption happens, start collecting:'
      ],
      list: [
        'Boarding passes and booking confirmation — the foundation of every claim',
        'Photos of the departure board showing the delay or cancellation, timestamped',
        'Any emails or texts from the airline about the disruption — especially anything stating the reason',
        'Written confirmation of the cause if you can get it — ask the gate agent directly and note their answer',
        'Receipts for everything you spend: hotels, meals, transport. Reasonable expenses during long delays are often reimbursable SEPARATELY from compensation, even in "extraordinary circumstances" cases where compensation itself is not owed'
      ],
      afterList: [
        'That last point deserves emphasis. Even when the airline legally owes you zero compensation — a genuine weather catastrophe — EU261 still requires them to provide care during long delays: meals, refreshments, and hotel accommodation for overnight waits. Airlines routinely fail to provide it and hope you will not ask. Ask. And if they refuse, keep receipts and claim the expenses after.'
      ]
    },
    {
      heading: 'The bottom line on protecting future trips',
      paragraphs: [
        'Compensation law is the repair kit, but a little structure helps future trips survive disruptions better. Book connecting flights on a single ticket rather than separate ones — on one ticket the airline owns your missed connection; on separate tickets you own it. Fly earlier in the day when it matters, because morning aircraft have not yet accumulated the day\'s delays. And consider [travel insurance](/insurance) that covers delays and cancellations for the gaps compensation law does not reach — especially on trips departing from or within the US, where the law barely protects you at all.',
        'But the single highest-value action from this article is backward-looking: think about every disrupted flight you have had in the past three years. Write down the ones that were delayed 3+ hours or cancelled with little notice. Then [check whether they qualify](https://airhelp.tpx.lu/VgNuZO5E). The floor of Frankfurt airport at 2am is a bad memory. €600 in your bank account is a considerably better one.'
      ]
    }
  ],
  bottomLine: 'EU261 entitles you to €250-€600 per person for 3+ hour delays, cancellations, and denied boarding on most flights touching Europe — valid for years after the flight. Claim it yourself for free if the case is clean; use a service like AirHelp (35% fee, no win no fee) when the airline fights back or your time is worth more than the difference. Either way, check your past flights — unclaimed compensation is real money sitting on the table.'
};

const path = 'src/lib/blog-articles.ts';
let content = fs.readFileSync(path, 'utf8');

if (content.includes(article.slug)) {
  console.log('already exists');
  process.exit(0);
}

const entry = '  ' + JSON.stringify(article, null, 2).replace(/\n/g, '\n  ') + ',\n';
const marker = 'export const blogArticles: BlogArticle[] = [\n';
const idx = content.indexOf(marker);
if (idx === -1) { console.error('marker not found'); process.exit(1); }
content = content.slice(0, idx + marker.length) + entry + content.slice(idx + marker.length);
fs.writeFileSync(path, content);
console.log('inserted. total articles:', (content.match(/"slug":/g) || []).length);
