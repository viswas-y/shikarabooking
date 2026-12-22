import { shikaraConfig } from '../config/shikaraConfig';

const SITE_URL = shikaraConfig.siteUrl || 'https://www.alleppeyshikara.online';
const DEFAULT_IMAGE = `${SITE_URL}/images/hero-shikara.jpg`;

export const ROUTE_SEO = {
  '/': {
    title: 'Alleppey Shikara Booking | Private Boat Ride from ₹2,000',
    description:
      'Book a private Shikara boat ride in Alleppey backwaters, Kerala. 2, 3 & 4-hour rides starting ₹2,000 per boat (up to 6 guests) with Captain & fuel. Hold with ₹1,000 advance.',
    image: DEFAULT_IMAGE,
  },
  '/shikara-ride-2-hours': {
    title: '2 Hour Private Shikara Ride in Alleppey – ₹2,000 Full Boat | AlleppeyShikara',
    description:
      'Explore Punnamada Lake & narrow village canals on a 2-hour private Shikara boat ride in Alleppey. ₹2,000 full boat (₹333/person for 6 guests) with captain & fuel.',
    image: `${SITE_URL}/images/shikara-card3-cover.jpg`,
  },
  '/shikara-ride-3-hours': {
    title: '3 Hour Classic Shikara Ride in Alleppey & Vembanad Lake – ₹3,000 | AlleppeyShikara',
    description:
      'Our most popular 3-hour private Shikara cruise through Alleppey village canals and open Vembanad Lake. ₹3,000 per boat (up to 6 guests). Ideal for sunsets.',
    image: `${SITE_URL}/images/shikara-card1-cover.jpg`,
  },
  '/shikara-ride-4-hours': {
    title: '4 Hour Deep Canals & Kainakary Paddy Fields Shikara Ride – ₹4,000 | AlleppeyShikara',
    description:
      'Discover remote Kainakary canals, water lily ponds, and below-sea-level Kuttanad paddy fields on a 4-hour private Shikara boat cruise in Alleppey.',
    image: `${SITE_URL}/images/shikara-card2-cover.jpg`,
  },
  '/shikara-ride-price': {
    title: 'Alleppey Shikara Boat Ride Price & Charges (2026 Tariff) | AlleppeyShikara',
    description:
      'Transparent private Shikara boat pricing in Alleppey: 2h ₹2,000, 3h ₹3,000, 4h ₹4,000 for up to 6 guests. No hidden fuel fees or sharing. Book direct on WhatsApp.',
    image: DEFAULT_IMAGE,
  },
  '/sunset-shikara-ride': {
    title: 'Sunset Shikara Ride in Alleppey (Vembanad Lake Golden Hour) | AlleppeyShikara',
    description:
      'Experience golden-hour sunset views across Vembanad Lake and calm backwater canals on a private 3-hour Sunset Shikara boat ride departing 3:30 PM from Punnamada.',
    image: `${SITE_URL}/images/gallery/gallery-crimson-sunset.jpg`,
  },
  '/shikara-ride-timings': {
    title: 'Alleppey Shikara Ride Timings & Daily Departure Schedule | AlleppeyShikara',
    description:
      'Check daily Alleppey Shikara departure slots from 6:00 AM sunrise to 3:30 PM sunset cruises. Flexible private departures from Punnamada Finishing Point.',
    image: DEFAULT_IMAGE,
  },
  '/shikara-routes': {
    title: 'Alleppey Shikara Backwater Routes, Canals & Stops | AlleppeyShikara',
    description:
      'Explore the 13 scenic stops along our Alleppey Shikara routes: Punnamada Lake, Nehru Trophy race course, narrow village canals, Vembanad Lake & Kainakary.',
    image: `${SITE_URL}/images/gallery/gallery-aerial-backwaters.jpg`,
  },
  '/shikara-ride-from-kochi': {
    title: 'Alleppey Shikara Day Trip from Kochi (Distance, Timings & Booking) | AlleppeyShikara',
    description:
      'Planning a backwater day trip from Kochi to Alleppey? Book a 2 to 4 hour private Shikara cruise departing Punnamada Jetty, just 1.5 hours from Kochi.',
    image: DEFAULT_IMAGE,
  },
  '/shikara-vs-houseboat': {
    title: 'Shikara Boat vs Houseboat in Alleppey – Which Should You Choose? | AlleppeyShikara',
    description:
      'Compare a private Shikara ride vs a traditional Houseboat in Alleppey on price, canal access, and experience. See why Shikara boats reach narrower village canals.',
    image: `${SITE_URL}/images/gallery/gallery-narrow-canal-canopy.jpg`,
  },
  '/boarding-point': {
    title: 'Punnamada Boarding Point & Jetty Directions | AlleppeyShikara',
    description:
      'Directions, parking, and jetty check-in guide for Jetty No. 4, Punnamada Finishing Point, Alappuzha. Distances from Railway Station, KSRTC Bus Stand, and Kochi.',
    image: DEFAULT_IMAGE,
  },
  '/booking-policy': {
    title: 'Booking Policy & Advance Reservation Terms | AlleppeyShikara',
    description:
      'Read AlleppeyShikara booking terms, ₹1,000 advance hold details, jetty check-in guidelines, and transparent full-boat pricing rules.',
    image: DEFAULT_IMAGE,
  },
  '/refund-policy': {
    title: 'Cancellation & Refund Policy | AlleppeyShikara',
    description:
      'View our transparent cancellation and weather-related refund policy for private Shikara rides at Punnamada Finishing Point, Alleppey.',
    image: DEFAULT_IMAGE,
  },
  '/privacy-policy': {
    title: 'Privacy Policy | AlleppeyShikara',
    description:
      'Learn how AlleppeyShikara protects your contact and reservation details when booking private backwater cruises.',
    image: DEFAULT_IMAGE,
  },
  '/terms': {
    title: 'Terms & Conditions | AlleppeyShikara',
    description:
      'Passenger safety guidelines, departure timings, and terms of service for private Shikara cruises with AlleppeyShikara.',
    image: DEFAULT_IMAGE,
  },
  '/contact': {
    title: 'Contact & Boarding Jetty Location (Punnamada, Alleppey) | AlleppeyShikara',
    description:
      'Contact AlleppeyShikara on WhatsApp or phone and get directions to Jetty No. 4, Punnamada Finishing Point, Alappuzha, Kerala 688013.',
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
