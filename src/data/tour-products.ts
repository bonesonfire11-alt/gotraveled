// Real tour product data scraped from GetYourGuide (December 2026).
// Prices are INR as shown to Indian visitors — GYG auto-converts at checkout.
// NOTE: these are direct GYG links until the Travelpayouts GetYourGuide program
// completes auto-review — then regenerate as tracked tpx.lu links (see playbook).

export interface TourProduct {
  name: string;
  url: string;
  priceInr: number;
  rating: number | null;
}

export interface DestinationProducts {
  source: 'getyourguide';
  browseUrl: string;
  products: TourProduct[];
}

export const tourProducts: Record<string, DestinationProducts> = {
  dubai: {
    source: 'getyourguide',
    browseUrl: 'https://www.getyourguide.com/dubai-l173/',
    products: [
      { name: 'Dubai: Desert Safari, Quad Bike, Camel Ride & Al Khayma Camp', url: 'https://www.getyourguide.com/dubai-l173/from-dubai-private-6-hour-desert-safari-dubai-w-bbq-t67792/', priceInr: 2814, rating: 4.9 },
      { name: 'Dubai: Desert Safari & Quad Biking with BBQ Dinner Options', url: 'https://www.getyourguide.com/dubai-l173/dubai-desert-safari-with-bbq-dinner-quad-biking-options-t31103/', priceInr: 2774, rating: 4.9 },
      { name: 'Dubai: The Luxury Yacht Tour with Live BBQ Option and Drinks', url: 'https://www.getyourguide.com/dubai-l173/dubai-the-luxury-yacht-tour-with-live-bbq-option-and-drinks-t432231/', priceInr: 2023, rating: 4.7 },
      { name: 'Dubai: Burj Khalifa Levels 124 & 125 Entry Ticket + Options', url: 'https://www.getyourguide.com/dubai-l173/dubai-burj-khalifa-levels-124-125-entry-ticket-options-t49019/', priceInr: 4781, rating: 4.3 },
      { name: 'Jet Ski to Burj Al Arab & Atlantis, Photo, Video & Ice Cream', url: 'https://www.getyourguide.com/dubai-l173/dubai-jetski-to-burj-arab-atlantis-w-pic-video-icecream-t59772/', priceInr: 3526, rating: 4.9 },
      { name: 'Dubai: Global Village Entry Ticket', url: 'https://www.getyourguide.com/dubai-l173/dubai-global-village-entry-ticket-t553170/', priceInr: 633, rating: 4.6 },
      { name: 'From Dubai: Abu Dhabi Premium Full-Day Sightseeing Tour', url: 'https://www.getyourguide.com/dubai-l173/from-dubai-abu-dhabi-city-sightseeing-tour-t60673/', priceInr: 8266, rating: 4.9 },
    ],
  },
  thailand: {
    source: 'getyourguide',
    browseUrl: 'https://www.getyourguide.com/bangkok-l169/',
    products: [
      { name: 'Bangkok: Grand Palace, Wat Pho, and Wat Arun Guided Tour', url: 'https://www.getyourguide.com/bangkok-l169/bangkok-grand-palace-wat-pho-and-wat-arun-guided-tour-t840436/', priceInr: 2054, rating: 4.8 },
      { name: 'Bangkok: Floating Market and Train Market Experience', url: 'https://www.getyourguide.com/pattaya-l182/bangkok-floating-market-and-train-market-experience-t1027531/', priceInr: 2738, rating: 4.9 },
      { name: 'Bangkok: The Newest Luxury 5-Star Chao Phraya Dinner Cruise', url: 'https://www.getyourguide.com/bangkok-l169/bangkok-the-newest-luxury-5-star-bangkok-chao-phraya-cruise-t960991/', priceInr: 4245, rating: 4.8 },
      { name: 'Bangkok: Muay Thai Boxing Tickets at Rajadamnern Stadium', url: 'https://www.getyourguide.com/bangkok-l169/bangkok-muay-thai-boxing-tickets-at-rajadamnern-stadium-t505196/', priceInr: 2738, rating: 4.9 },
      { name: 'Bangkok: Canal Long-Tail Boat Tour — Wat Paknam & Local Life', url: 'https://www.getyourguide.com/bangkok-l169/bangkok-canal-tour-river-local-life-wat-arun-guide-visit-t1265462/', priceInr: 1885, rating: 4.5 },
      { name: 'Bangkok: Grand Palace, Wat Arun & Wat Pho Guided Tour', url: 'https://www.getyourguide.com/bangkok-l169/bangkok-grand-palace-wat-arun-wat-pho-guided-tour-t1341052/', priceInr: 1374, rating: 4.6 },
      { name: 'From Bangkok: Ayutthaya Temples Guided Tour with Lunch', url: 'https://www.getyourguide.com/bangkok-l169/from-bangkok-ayutthaya-temples-guided-tour-with-lunch-t383879/', priceInr: 4108, rating: 4.7 },
    ],
  },
  singapore: {
    source: 'getyourguide',
    browseUrl: 'https://www.getyourguide.com/singapore-l170/',
    products: [
      { name: 'Singapore River Cruise, Gardens & Spectra Light Shows Tour', url: 'https://www.getyourguide.com/singapore-l170/singapore-river-cruise-gardens-spectra-light-shows-tour-t1498384/', priceInr: 2573, rating: 4.9 },
      { name: 'Singapore: Marina Bay Sands SkyPark Observation Deck Ticket', url: 'https://www.getyourguide.com/singapore-l170/marina-bay-sands-skypark-observation-deck-ticket-t131787/', priceInr: 2501, rating: 4.5 },
      { name: 'Gardens by the Bay: 3 Attractions & Optional Skyway Access', url: 'https://www.getyourguide.com/singapore-l170/gardens-by-the-bay-entry-ticket-t1451559/', priceInr: 3573, rating: 4.6 },
      { name: 'Singapore: Chinatown, Little India & Kampong Glam Local Tour', url: 'https://www.getyourguide.com/singapore-l170/singapore-chinatown-little-india-kampong-glam-local-tour-t1600299/', priceInr: 6803, rating: 5.0 },
      { name: 'Singapore: Big Bus Hop-On Hop-Off Tour by Open-Top Bus', url: 'https://www.getyourguide.com/singapore-l170/singapore-big-bus-hop-on-hop-off-tour-by-open-top-bus-t204940/', priceInr: 4788, rating: 4.5 },
      { name: 'Singapore: Universal Studios Singapore Entry Ticket', url: 'https://www.getyourguide.com/singapore-l170/singapore-universal-studios-singapore-entry-ticket-t1452315/', priceInr: 5431, rating: 4.3 },
    ],
  },
  malaysia: {
    source: 'getyourguide',
    browseUrl: 'https://www.getyourguide.com/kuala-lumpur-l171/',
    products: [
      { name: 'Kuala Lumpur Grand Full-Day Guided Tour with 25 Attractions', url: 'https://www.getyourguide.com/kuala-lumpur-l171/kuala-lumpur-grand-full-day-guided-tour-with-25-attractions-t457694/', priceInr: 2230, rating: 4.7 },
      { name: 'Kuala Lumpur: Batu Caves, Ramayana Caves & Kanching Falls', url: 'https://www.getyourguide.com/kuala-lumpur-l171/kanching-waterfalls-experience-with-batu-caves-and-hotspring-t533172/', priceInr: 2212, rating: 4.5 },
      { name: 'Kuala Lumpur: Full-Day Private City Highlights Tour', url: 'https://www.getyourguide.com/kuala-lumpur-l171/kuala-lumpur-full-day-private-city-highlights-tour-t873247/', priceInr: 4645, rating: 4.7 },
      { name: 'Genting Highlands & Batu Caves: Private Full-Day Tour', url: 'https://www.getyourguide.com/batu-caves-l266884/batu-caves-genting-highlands-full-day-trip-t1624137/', priceInr: 5622, rating: 5.0 },
      { name: 'Cameron Highlands Tea and Mossy Forest Private Guided Tour', url: 'https://www.getyourguide.com/kuala-lumpur-l171/cameron-highland-tea-and-mossy-forest-private-guided-tour-t1537333/', priceInr: 8096, rating: 5.0 },
      { name: 'Kanching Waterfall: Hiking, Swimming & Nature Escape', url: 'https://www.getyourguide.com/rawang-l151342/kanching-waterfall-hiking-swimming-nature-escape-t1623954/', priceInr: 3052, rating: null },
    ],
  },
  'hong-kong': {
    source: 'getyourguide',
    browseUrl: 'https://www.getyourguide.com/hong-kong-l174/',
    products: [
      { name: 'Hong Kong: Victoria Harbor Night Cruise with Unlimited Drinks', url: 'https://www.getyourguide.com/hong-kong-l174/hong-kong-victoria-harbor-symphony-unlimited-drink-cruise-t194297/', priceInr: 1327, rating: 4.4 },
      { name: 'Hong Kong 6-Hour Walking Tour: Landmarks & Highlights with Lunch', url: 'https://www.getyourguide.com/hong-kong-l174/hong-kong-new-city-highlights-guided-tour-wentry-lunch-t1224369/', priceInr: 7348, rating: 4.9 },
      { name: 'Hong Kong: Ngong Ping 360 Cable Car, Tai O & Big Buddha Tour', url: 'https://www.getyourguide.com/hong-kong-l174/hong-kong-ngong-ping-360-cable-car-tai-o-big-buddha-tour-t147402/', priceInr: 6281, rating: 4.7 },
      { name: 'Hong Kong: 7-Course Street & Restaurant Food Tour', url: 'https://www.getyourguide.com/hong-kong-l174/hong-kong-street-food-tour-with-locals-dim-sum-wonton-t140322/', priceInr: 5333, rating: 4.9 },
      { name: 'Hong Kong Disneyland Park Tickets', url: 'https://www.getyourguide.com/hong-kong-l174/hong-kong-disneyland-park-tickets-t194756/', priceInr: 7929, rating: 4.6 },
      { name: 'Hong Kong: Peak Tram / Sky Terrace 428 Skyline View', url: 'https://www.getyourguide.com/hong-kong-l174/hong-kong-peak-tram-sky-terrace-428-ticket-skyline-view-t1575554/', priceInr: 1468, rating: 4.7 },
      { name: 'Hong Kong: Victoria Harbour Evening Cruise with Drinks', url: 'https://www.getyourguide.com/hong-kong-l174/starlight-victoria-harbour-night-yacht-tour-stunning-view-t558058/', priceInr: 960, rating: 4.6 },
    ],
  },
  mauritius: {
    source: 'getyourguide',
    browseUrl: 'https://www.getyourguide.com/mauritius-l2105/',
    products: [
      { name: 'Mauritius: Ile aux Cerfs Catamaran Lagoon Experience + BBQ', url: 'https://www.getyourguide.com/mahebourg-l2084/mauritius-ilot-malinot-boat-tour-with-snorkeling-lunch-t1130829/', priceInr: 5007, rating: 4.5 },
      { name: 'Trou-aux-Biches: Submarine Tour to the Star Hope Wreck', url: 'https://www.getyourguide.com/trou-aux-biches-l145280/trou-aux-biches-submarine-tour-to-the-star-hope-wreck-t460873/', priceInr: 14677, rating: 4.7 },
      { name: 'Mauritius: Private Southwest Tour — Scenic Highlights', url: 'https://www.getyourguide.com/chamarel-l2088/mauritius-sightseeing-south-west-tour-t442365/', priceInr: 10730, rating: 4.8 },
      { name: 'Mauritius: Catamaran Cruise to Ile aux Cerfs with BBQ Lunch', url: 'https://www.getyourguide.com/trou-d-eau-douce-l32321/mauritius-catamaran-cruise-to-ile-aux-cerfs-with-bbq-lunch-t617255/', priceInr: 5053, rating: 4.4 },
      { name: 'Casela Nature Park Experience', url: 'https://www.getyourguide.com/casela-nature-park-l2071/casela-nature-park-full-day-safari-experience-adult-t1502983/', priceInr: 7431, rating: 4.4 },
    ],
  },
  europe: {
    source: 'getyourguide',
    browseUrl: 'https://www.getyourguide.com/paris-l16/',
    products: [
      { name: 'Paris: Louvre Priority Access — Mona Lisa & Museum Icons Guided Tour', url: 'https://www.getyourguide.com/paris-l16/louvre-museum-guided-tour-with-mona-lisa-t989157/', priceInr: 4769, rating: 4.6 },
      { name: 'Paris: Eiffel Tower Summit or 2nd Floor Entry Ticket with Elevator', url: 'https://www.getyourguide.com/paris-l16/eiffel-tower-summit-or-2nd-floor-access-sight-seeing-tour-t983435/', priceInr: 2981, rating: 4.5 },
      { name: 'Paris: 1-Hour Seine Cruise from the Eiffel Tower', url: 'https://www.getyourguide.com/paris-l16/paris-1-hour-seine-cruise-departing-from-the-eiffel-tower-t193940/', priceInr: 1788, rating: 4.4 },
      { name: 'Versailles Palace & Garden Tour with Timed Entry & Transport', url: 'https://www.getyourguide.com/paris-l16/skip-the-line-versailles-palace-garden-tour-with-transport-t199048/', priceInr: 7516, rating: 4.7 },
      { name: 'Rome: Colosseum, Roman Forum & Palatine Hill Guided Tour', url: 'https://www.getyourguide.com/rome-l33/colosseum-roman-forum-palatine-hill-guided-tour-t195566/', priceInr: 4868, rating: 4.8 },
      { name: 'Rome: Vatican Museums, Sistine Chapel & Basilica Tour', url: 'https://www.getyourguide.com/rome-l33/rome-vatican-museums-sistine-chapel-basilica-tour-t429439/', priceInr: 6359, rating: 4.7 },
      { name: 'Rome: Pasta & Tiramisu Class with Fine Wine by the Vatican', url: 'https://www.getyourguide.com/rome-l33/pasta-tiramisu-making-class-in-locally-loved-restaurant--t453961/', priceInr: 2981, rating: 4.9 },
    ],
  },
};
