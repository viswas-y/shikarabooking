/**
 * CENTRAL ALLEPPEYSHIKARA CONFIGURATION
 * All prices, contact numbers, start times, route stops, and booking rules
 * can be edited right here in this single file.
 */

export const shikaraConfig = {
  // Brand & Contact details
  brandName: 'Alleppey Shikara',
  siteUrl: 'https://www.alleppeyshikara.online',
  tagline: 'Private Shikara Rides in Alleppey, Kerala',
  businessDescription: 'Alleppey Shikara is a local booking service. We arrange private Shikara rides operated by local boat owners in Alleppey.',
  operatorDisclosure: 'Rides operated by local boat owners.',
  contactLabel: '9747362645',
  phoneFormatted: '097473 62645',
  phoneNumberClean: '+919747362645',
  whatsappFormatted: '097473 62645',
  whatsappNumber: '916282447261',
  email: 'bookshikara@gmail.com',
  jettyAddress: 'Finishing Point, Alleppey, Kerala',
  googleMapsUrl: 'https://maps.google.com/?q=Finishing+Point+Alleppey+Kerala',
  upi: {
    name: 'Viswas Y',
    id: 'ambadyviswas7@oksbi',
    paymentText: 'Pay the advance by UPI to Viswas Y, ambadyviswas7@oksbi, on behalf of Alleppey Shikara.',
  },

  // 13 Master Route Stops across Alleppey Backwaters
  masterRouteStops: [
    { number: 1, title: 'Alleppey Boat Stand', desc: 'Boarding point and captain welcome at the historic jetty stand.' },
    { number: 2, title: 'Punnamada Lake & Houseboat Stand', desc: 'Cruising past traditional moored kettuvallam houseboats into open waters.' },
    { number: 3, title: 'Nehru Trophy Race Start & Finish', desc: 'Glide across the iconic snake boat race track course.' },
    { number: 4, title: 'Kavungal Village Narrow Canals', desc: 'Enter shallow, calm tributaries shaded by rustic coconut palms.' },
    { number: 5, title: 'Kuppapuram Village Canals', desc: 'Authentic village waterways with quiet backwater life and country boats.' },
    { number: 6, title: 'Paddy Fields & Temples', desc: 'Expansive below-sea-level paddy fields and heritage riverside temples.' },
    { number: 7, title: 'Village Life & Coir Making', desc: 'Witness traditional coconut husk retting, coir spinning wheels, and rural homes.' },
    { number: 8, title: 'Vembanad Lake', desc: 'Vast open freshwater lake with refreshing cool breezes and wide horizons.' },
    { number: 9, title: 'Panackal Small Canal', desc: 'Intimate, shallow canal passages inaccessible to large motorized houseboats.' },
    { number: 10, title: 'Lake Palace Resort Front', desc: 'Picturesque island resort waterfront and scenic backwater architecture.' },
    { number: 11, title: 'Vilakkumaram Heritage Canals', desc: 'Ancient canal network flanked by lush tropical foliage and bird habitats.' },
    { number: 12, title: 'Kainakary & Kuttamangalam Bridges', desc: 'Gliding under rustic low wooden and concrete village footbridges.' },
    { number: 13, title: 'Sunset over Vembanad Lake (Sunset start)', desc: 'Magical golden-hour sunset reflections across the open waters (on sunset departures).' }
  ],

  // Pricing Logic
  pricing: {
    advanceAmount: 1000, // Fixed advance required to confirm booking (in INR)
    baseGuestLimit: 6, // Base price covers up to 6 guests
    maxGuests: 10, // Maximum allowed on a single Shikara
    extraGuestRatePerHour: 100, // INR 100 per extra guest beyond 6, per hour
    childrenUnder5Free: true,
    currencySymbol: '₹',
    balancePaymentText: 'at the jetty before the ride, by cash or UPI',
    refundTimelineText: 'within 1-2 days',
    perPersonClarification: 'Based on 6 guests on a 2-hour ride. Minimum charge ₹2,000 per boat.',
    policyNotice: 'Rides operated by local boat owners. ₹1,000 advance confirms the booking; balance paid at the jetty before the ride, by cash or UPI.',
  },

  // Ride Tiers (2h, 3h, 4h cumulative routes)
  rides: [
    {
      id: 'ride-2h',
      durationHours: 2,
      durationLabel: '2 Hours',
      name: 'Glimpse of Village Canals',
      shortDescription: 'Ideal intro cruise. Glide through narrow palm-fringed village canals and backwater homes.',
      basePrice: 2000,
      guestLimitText: 'Up to 6 guests included',
      stopsCount: 4,
      imageUrl: '/images/shikara-card3-cover.jpg',
      badge: '2 Hour Ride',
      highlight: 'Private 2-hour Shikara ride through Punnamada Lake and quiet village canals, operated by local boat owners.',
      boatPhotos: [
        {
          url: '/images/shikara-card3-cover.jpg',
          title: '2 Hour Private Shikara',
          caption: 'Long wooden shikara with traditional sacred bow, arched sun canopy, and yellow forward deck.'
        },
        {
          url: '/images/shikara-card3-inside-1.jpg',
          title: 'Front Bow Sunbed & Night Lighting',
          caption: 'Stainless steel curved bow railing with spacious yellow sunbed cushion and deck spotlights.'
        },
        {
          url: '/images/shikara-card3-inside-2.jpg',
          title: 'Helm Station & Night Deck Vista',
          caption: 'Carved wooden helm station looking out to illuminated backwaters and forward lounge.'
        },
        {
          url: '/images/shikara-card3-inside-3.jpg',
          title: 'Vibrant Multi-Color Mood Lighting',
          caption: 'Magical evening backwater cruise experience with illuminated canopy lighting and banquet seating.'
        },
        {
          url: '/images/shikara-card3-inside-4.jpg',
          title: 'Rear Luxury Wooden Sofa Lounge',
          caption: 'Deep cushioned blue wooden sofas with gold pillows, tea table, and warm overhead lighting.'
        }
      ],
      routeStops: [
        { title: 'Punnamada Boarding Jetty', desc: 'Board your private shikara with life jackets and captain welcome.' },
        { title: 'Punnamada Lake & Houseboat Basin', desc: 'Pass traditional kettuvallam houseboats moored along the shore.' },
        { title: 'Nehru Trophy Boat Race Track', desc: 'Glide across the iconic waters where snake boat races take place.' },
        { title: 'Narrow Village Canals', desc: 'Enter shallow, shaded canals to observe local coir weaving and daily life.' }
      ]
    },
    {
      id: 'ride-3h',
      durationHours: 3,
      durationLabel: '3 Hours',
      name: 'Classic Backwaters & Lake Cruise',
      shortDescription: 'Combines deep village canal exploration with open Vembanad Lake cruising.',
      basePrice: 3000,
      guestLimitText: 'Up to 6 guests included',
      stopsCount: 6,
      imageUrl: '/images/shikara-card1-cover.jpg',
      badge: '3 Hour Ride',
      highlight: 'Private 3-hour Shikara cruise covering village canals and open Vembanad Lake, operated by local boat owners.',
      boatPhotos: [
        {
          url: '/images/shikara-card1-cover.jpg',
          title: '3 Hour Private Shikara',
          caption: 'Traditional covered wooden shikara boat gliding smoothly through Alleppey backwaters.'
        },
        {
          url: '/images/shikara-card1-inside-1.jpg',
          title: 'Cane Armchairs & Captain Helm',
          caption: 'Handcrafted cane seating with headrests, cushioned side benches, and open 360° views.'
        },
        {
          url: '/images/shikara-card1-inside-2.jpg',
          title: 'Full-Length Daybed Lounger',
          caption: 'Relaxing cushioned daybed with traditional wooden pillars, canopy shade, and washbasin.'
        }
      ],
      routeStops: [
        { title: 'Punnamada Boarding Jetty', desc: 'Boarding and departure from Punnamada finishing point.' },
        { title: 'Punnamada Lake & Houseboat Stands', desc: 'Sail past majestic wooden houseboats into open channels.' },
        { title: 'Nehru Trophy Race Course', desc: 'Cruise the legendary waters of the annual Nehru Trophy race.' },
        { title: 'Deep Village Canals & Coconut Groves', desc: 'Venture through narrow, palm-shaded waterways past rural homes.' },
        { title: 'Vembanad Lake Breeze Stretch', desc: 'Emerge onto the magnificent, open blue waters of Vembanad Lake.' },
        { title: 'Sunset Island Vista', desc: 'Tranquil evening golden-hour crossing with panoramic backwater views.' }
      ]
    },
    {
      id: 'ride-4h',
      durationHours: 4,
      durationLabel: '4 Hours',
      name: 'Deep Canals & Paddy Fields Explorer',
      shortDescription: 'The ultimate immersive voyage into remote Kainakary canals and below-sea-level paddy fields.',
      basePrice: 4000,
      guestLimitText: 'Up to 6 guests included',
      stopsCount: 8,
      imageUrl: '/images/shikara-card2-cover.jpg',
      badge: '4 Hour Ride',
      highlight: 'Extended 4-hour private Shikara cruise covering Kainakary canals, water lilies, and Kuttanad paddy fields.',
      boatPhotos: [
        {
          url: '/images/shikara-card2-cover.jpg',
          title: '4 Hour Private Shikara',
          caption: 'Traditional arched thatched wooden shikara with bow safety railings and open sides.'
        },
        {
          url: '/images/shikara-card2-inside-1.jpg',
          title: 'Captain Helm & Cushioned Lounge',
          caption: 'Ergonomic helm seat, wooden ship wheel, cane armchairs, and mobile charging ports.'
        },
        {
          url: '/images/shikara-card2-inside-2.jpg',
          title: 'Cane Club Chairs & Relaxation Daybed',
          caption: 'Three handcrafted cane chairs with black cushions, wooden table, and yellow sunbed.'
        },
        {
          url: '/images/shikara-card2-inside-3.jpg',
          title: 'Front Helm View & Shaded Canopy',
          caption: 'Panoramic view looking past the captain wheel and front spotlight out onto the canal.'
        }
      ],
      routeStops: [
        { title: 'Finishing Point Boarding Jetty', desc: 'Departure and safety overview from Finishing Point, Alleppey.' },
        { title: 'Punnamada Lake & Houseboat Mooring', desc: 'Begin glide past anchored heritage houseboats.' },
        { title: 'Snake Boat Racing Track', desc: 'Historic waterway of Kerala boat race traditions.' },
        { title: 'Narrow Village Canals', desc: 'Village life, coir spinning wheels, and children by the water.' },
        { title: 'Open Vembanad Lake Coast', desc: 'Expansive breezy views across India’s longest freshwater lake.' },
        { title: 'Inner Kainakary Waterways', desc: 'Hidden secondary canals inaccessible to all larger motorized boats.' },
        { title: 'Kuttanad Below-Sea-Level Paddy Fields', desc: 'Farming below sea level protected by ancient earthen dykes.' },
        { title: 'Water Lily Lagoon & Duck Farms', desc: 'Stunning pink and white lotus blooms and free-ranging duck flocks.' }
      ]
    }
  ],

  // Available Daily Start Time Slots
  timeSlots: [
    { id: 'sunrise', time: '6:00 AM', label: 'Sunrise (6:00 AM)', tag: 'Mist & Birds', desc: 'Calmest water, morning mist, and chirping kingfishers.' },
    { id: 'morning', time: '9:00 AM', label: 'Morning (9:00 AM)', tag: 'Village Life', desc: 'Gentle sunshine, lively village activities, and coir weaving.' },
    { id: 'afternoon', time: '12:00 PM', label: 'Afternoon (12:00 PM)', tag: 'Shaded Canals', desc: 'Quiet waterways under heavy green palm shade; lunch stop possible.' },
    { id: 'sunset', time: '3:30 PM', label: 'Sunset (3:30 PM)', tag: 'Golden Hour', desc: 'Cool breeze, sunset colors over the open lake. High demand.' }
  ],

  // Inclusions and Optional Add-ons
  inclusions: [
    { title: '100% Private Boat', desc: 'The entire Shikara is reserved exclusively for your family or group, operated by a local boat owner.' },
    { title: 'Experienced Local Captain', desc: 'Skilled local boatman who knows the backwater canals and village routes.' },
    { title: 'Fuel Included', desc: 'No extra fuel surcharges for your selected ride duration.' },
    { title: 'Safety Life Jackets', desc: 'Life jackets available onboard for adult and child passengers.' },
    { title: 'Cushioned Seating Lounge', desc: 'Traditional wooden Shikara with cushioned seating, pillows, and shaded canopy.' },
    { title: 'Route & Sightseeing', desc: 'Access to narrow village canals, backwater waterways, and open lake views.' }
  ],

  optionalExtras: [
    { title: 'Hot Kerala Tea & Snacks', desc: 'Tea and snacks at a lakeside stall on request.' },
    { title: 'Traditional Kerala Lunch', desc: 'Meals at a village restaurant on request.' },
    { title: 'Village Toddy Shop Stop', desc: 'Local village eatery stop on request (paid directly at the stop).' }
  ],

  // Why Choose Us (3 Core Pillars)
  whyChooseUs: [
    {
      title: 'Local Boat Owners & Captains',
      subtitle: 'Operated locally in Alleppey',
      desc: 'Alleppey Shikara arranges rides operated directly by experienced local boat owners and captains familiar with backwater canals.'
    },
    {
      title: 'Fully Private Boat',
      subtitle: 'No shared strangers',
      desc: 'Whether you are 2 people or a group of up to 6 guests, the entire boat is reserved exclusively for your group.'
    },
    {
      title: 'Reaches Narrow Canals',
      subtitle: 'Small wooden Shikara access',
      desc: 'Large houseboats stay on wider main channels, whereas a low-draft wooden Shikara enters shallow, shaded village canals and passes under low bridges.'
    }
  ],

  // 4 Steps of Booking
  bookingSteps: [
    {
      step: '01',
      title: 'Pick Your Ride',
      desc: 'Choose 2 hours (₹2,000), 3 hours (₹3,000), or 4 hours (₹4,000) per boat for up to 6 guests.'
    },
    {
      step: '02',
      title: 'Send on WhatsApp',
      desc: 'Send your date, time slot, and guest count via WhatsApp or phone to check slot availability.'
    },
    {
      step: '03',
      title: 'Pay ₹1,000 Advance',
      desc: 'Pay the ₹1,000 advance by UPI to Viswas Y, ambadyviswas7@oksbi, on behalf of Alleppey Shikara.'
    },
    {
      step: '04',
      title: 'Board at Finishing Point',
      desc: 'Arrive at Finishing Point, Alleppey, meet the boat operator, and pay the balance at the jetty before the ride, by cash or UPI.'
    }
  ],

  // FAQs (Accordion logic)
  faqs: [
    {
      q: 'Is the shikara ride completely private or shared with other people?',
      a: 'All Shikara rides arranged through Alleppey Shikara are private. The boat is reserved solely for your group and operated by local boat owners, without pooling strangers.'
    },
    {
      q: 'What is the maximum group size per boat?',
      a: 'Base fares cover up to 6 guests per boat. Larger groups up to 10 guests can be accommodated with an extra guest charge of ₹100 per person per hour.'
    },
    {
      q: 'How does the pricing work? Is it per boat or per person?',
      a: 'Pricing is strictly per boat for up to 6 guests: 2 hours is ₹2,000, 3 hours is ₹3,000, and 4 hours is ₹4,000. Any ₹333 per person figure is based on 6 guests on a 2-hour ride. Minimum charge ₹2,000 per boat.'
    },
    {
      q: 'Are food and drinks provided during the cruise?',
      a: 'Food is not included in the boat fare. On request, the captain can stop at a riverside tea stall or village restaurant, where guests pay directly.'
    },
    {
      q: 'What is the difference between a Shikara and a Houseboat?',
      a: 'A Shikara is a smaller open-sided wooden day boat that can enter narrow village canals and go under low bridges where larger overnight houseboats cannot fit. Day houseboats typically cost much more and stay on wider channels.'
    },
    {
      q: 'Where is the starting point / boarding jetty?',
      a: 'Rides depart from Finishing Point, Alleppey, Kerala. Details and directions are shared on WhatsApp upon booking confirmation.'
    },
    {
      q: 'Which time slots are available?',
      a: 'Daily slots depart at 6:00 AM (Sunrise), 9:00 AM (Morning), 12:00 PM (Afternoon), and 3:30 PM (Sunset), subject to availability.'
    },
    {
      q: 'How do advance payment and cancellation refunds work?',
      a: 'A ₹1,000 advance confirms the booking (paid by UPI to Viswas Y, ambadyviswas7@oksbi, on behalf of Alleppey Shikara), and the balance is paid at the jetty before the ride, by cash or UPI. Cancellations more than 24 hours before the ride receive a full refund; cancellations within 24 hours or no-shows receive no refund. Weather/rain cancellations or operator cancellations receive a full refund by UPI within 1-2 days.'
    }
  ]
};

/**
 * Calculate dynamic ride prices based on configuration
 */
export function calculateRidePrice(durationHours, guestCount = 2, isPeakSeason = false) {
  const ride = shikaraConfig.rides.find(r => r.durationHours === durationHours) || shikaraConfig.rides[1];
  let basePrice = ride.basePrice;

  // Extra guest logic beyond 6 guests
  const extraGuests = Math.max(0, guestCount - shikaraConfig.pricing.baseGuestLimit);
  const extraGuestFee = extraGuests * shikaraConfig.pricing.extraGuestRatePerHour * durationHours;

  const total = basePrice + extraGuestFee;
  const advance = shikaraConfig.pricing.advanceAmount;
  const balance = Math.max(0, total - advance);

  const perPersonFor2 = Math.round(total / 2);
  const perPersonFor4 = Math.round(total / 4);
  const perPersonFor6 = Math.round(total / 6);
  const perPersonActual = Math.round(total / Math.max(1, guestCount));

  return {
    ride,
    durationHours,
    guestCount,
    basePrice,
    extraGuests,
    extraGuestFee,
    totalPrice: total,
    advanceAmount: advance,
    balanceAtJetty: balance,
    perPersonFor2,
    perPersonFor4,
    perPersonFor6,
    perPersonActual
  };
}
