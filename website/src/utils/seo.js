import { shikaraConfig } from '../config/shikaraConfig';

const SITE_URL = shikaraConfig.siteUrl || 'https://www.alleppeyshikara.online';
const DEFAULT_IMAGE = `${SITE_URL}/images/hero-shikara.jpg`;

export const ROUTE_SEO = {
  '/': {
    title: 'Alleppey Shikara Booking | Private Boat Ride from ₹2,000',
    description:
      'Alleppey Shikara is a local booking service arranging private Shikara rides operated by local boat owners in Alleppey. 2 hours ₹2,000, 3 hours ₹3,000, 4 hours ₹4,000 per boat (up to 6 guests).',
    image: DEFAULT_IMAGE,
  },
  '/about': {
    title: 'About Us | Alleppey Shikara Local Booking Service',
    description:
      'Alleppey Shikara is a local booking service. We arrange private Shikara rides operated by local boat owners in Alleppey from Finishing Point, Alleppey, Kerala.',
    image: DEFAULT_IMAGE,
  },
  '/shikara-ride-2-hours': {
    title: '2 Hour Private Shikara Ride in Alleppey – ₹2,000 per boat | Alleppey Shikara',
    description:
      'Private 2-hour Shikara boat ride in Alleppey for ₹2,000 per boat (up to 6 guests). ₹333 per person based on 6 guests on a 2-hour ride (minimum charge ₹2,000 per boat). Rides operated by local boat owners.',
    image: `${SITE_URL}/images/shikara-card3-cover.jpg`,
  },
  '/shikara-ride-3-hours': {
    title: '3 Hour Classic Shikara Ride in Alleppey – ₹3,000 per boat | Alleppey Shikara',
    description:
      'Private 3-hour Shikara boat ride in Alleppey through village canals and Vembanad Lake for ₹3,000 per boat (up to 6 guests). Rides operated by local boat owners.',
    image: `${SITE_URL}/images/shikara-card1-cover.jpg`,
  },
  '/shikara-ride-4-hours': {
    title: '4 Hour Deep Canals & Paddy Fields Shikara Ride – ₹4,000 per boat | Alleppey Shikara',
    description:
      'Private 4-hour Shikara boat ride covering Kainakary canals, water lily lagoons, and Kuttanad paddy fields for ₹4,000 per boat (up to 6 guests). Operated by local boat owners.',
    image: `${SITE_URL}/images/shikara-card2-cover.jpg`,
  },
  '/shikara-ride-price': {
    title: 'Alleppey Shikara Boat Ride Price (₹2,000 – ₹4,000 per boat) | Alleppey Shikara',
    description:
      'Transparent private Shikara boat rates in Alleppey: 2 hours ₹2,000, 3 hours ₹3,000, 4 hours ₹4,000 per boat for up to 6 guests. Advance ₹1,000 by UPI; balance paid at jetty.',
    image: DEFAULT_IMAGE,
  },
  '/sunset-shikara-ride': {
    title: 'Sunset Shikara Ride in Alleppey (3:30 PM Slot) | Alleppey Shikara',
    description:
      'Private evening Shikara boat ride across Vembanad Lake and Alleppey backwater canals (3 hours ₹3,000, 4 hours ₹4,000 per boat, up to 6 guests). Operated by local boat owners.',
    image: `${SITE_URL}/images/gallery/gallery-crimson-sunset.jpg`,
  },
  '/shikara-ride-timings': {
    title: 'Alleppey Shikara Ride Timings & Daily Departure Slots | Alleppey Shikara',
    description:
      'Daily Alleppey Shikara departure slots at 6:00 AM, 9:00 AM, 12:00 PM, and 3:30 PM from Finishing Point, Alleppey, Kerala. Rides operated by local boat owners.',
    image: DEFAULT_IMAGE,
  },
  '/shikara-routes': {
    title: 'Alleppey Shikara Backwater Routes & 13 Canal Stops | Alleppey Shikara',
    description:
      'Route stops along Alleppey Shikara rides departing Finishing Point, Alleppey: Punnamada Lake, Nehru Trophy course, narrow village canals, Vembanad Lake & Kainakary.',
    image: `${SITE_URL}/images/gallery/gallery-aerial-backwaters.jpg`,
  },
  '/shikara-ride-from-kochi': {
    title: 'Alleppey Shikara Day Trip from Kochi (Guide & Timings) | Alleppey Shikara',
    description:
      'Day trip guide from Kochi to Finishing Point, Alleppey for private 2h (₹2,000), 3h (₹3,000), or 4h (₹4,000) Shikara rides operated by local boat owners.',
    image: DEFAULT_IMAGE,
  },
  '/shikara-vs-houseboat': {
    title: 'Shikara Boat vs Houseboat in Alleppey | Alleppey Shikara',
    description:
      'Compare a private Shikara boat ride (2h ₹2,000, 3h ₹3,000, 4h ₹4,000 per boat) vs a Houseboat in Alleppey on cost, narrow canal access, and seating.',
    image: `${SITE_URL}/images/gallery/gallery-narrow-canal-canopy.jpg`,
  },
  '/boarding-point': {
    title: 'Boarding Point & Directions (Finishing Point, Alleppey) | Alleppey Shikara',
    description:
      'Boarding point details and directions for Finishing Point, Alleppey, Kerala. Distances from Alappuzha KSRTC Bus Stand, Railway Station, and Kochi.',
    image: DEFAULT_IMAGE,
  },
  '/booking-policy': {
    title: 'Booking, Cancellation & Refund Policy | Alleppey Shikara',
    description:
      'Read booking, advance UPI payment, 24-hour cancellation, weather refund, and 1-2 day UPI refund terms for private Shikara rides arranged by Alleppey Shikara.',
    image: DEFAULT_IMAGE,
  },
  '/refund-policy': {
    title: 'Booking, Cancellation & Refund Policy | Alleppey Shikara',
    description:
      'Full advance refund for cancellations over 24 hours before the ride, rain/weather cancellations, or operator cancellations. Refunds sent by UPI within 1-2 days.',
    image: DEFAULT_IMAGE,
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Alleppey Shikara',
    description:
      'Read what information Alleppey Shikara collects when you inquire via WhatsApp, phone, or email, and analytics tags on alleppeyshikara.online.',
    image: DEFAULT_IMAGE,
  },
  '/terms': {
    title: 'Terms & Conditions | Alleppey Shikara',
    description:
      'Passenger safety guidelines, departure timings, and booking service terms for private Shikara rides arranged through Alleppey Shikara.',
    image: DEFAULT_IMAGE,
  },
  '/contact': {
    title: 'Contact Alleppey Shikara | Finishing Point, Alleppey, Kerala',
    description:
      'Contact Alleppey Shikara at Finishing Point, Alleppey, Kerala. Phone: 097473 62645, Email: bookshikara@gmail.com.',
    image: DEFAULT_IMAGE,
  },
};

function upsertMeta(selector, createAttrs, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(createAttrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Updates document title, canonical URL, Open Graph, and Twitter Card metadata for the active route.
 */
export function applyRouteSeo(pathname) {
  if (typeof document === 'undefined') return;
  const cleanPath = pathname && pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  const seo = ROUTE_SEO[cleanPath] || ROUTE_SEO['/'];
  const canonicalUrl = `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`;
  const ogImage = seo.image || DEFAULT_IMAGE;

  document.title = seo.title;
  upsertLink('canonical', canonicalUrl);

  upsertMeta('meta[name="description"]', { name: 'description' }, seo.description);
  upsertMeta('meta[property="og:title"]', { property: 'og:title' }, seo.title);
  upsertMeta('meta[property="og:description"]', { property: 'og:description' }, seo.description);
  upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
  upsertMeta('meta[property="og:image"]', { property: 'og:image' }, ogImage);

  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, seo.title);
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, seo.description);
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, ogImage);
}
