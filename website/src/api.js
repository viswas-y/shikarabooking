// AlleppeyShikara API Client
// Connects to CMS Backend running on port 5000

export const CMS_URL = import.meta.env.VITE_CMS_URL || 'http://localhost:5000';

// Fallback seed data in case CMS is not reachable
export const FALLBACK_CONTENT = {
  settings: {
    businessName: 'Alleppey Shikara',
    brandTagline: 'Local Shikara Booking Service',
    phone: '097473 62645',
    email: 'bookshikara@gmail.com',
    address: 'Finishing Point, Alleppey, Kerala',
    whatsapp: '+916282447261',
    currency: '₹',
    operatingHours: '06:00 AM – 06:30 PM Daily'
  },
  hero: {
    title: 'Alleppey Shikara',
    subtitle: 'SHIKARA CRUISE • ALLEPPEY',
    tagline: 'Private Shikara rides arranged by local boat owners in Alleppey.',
    description: 'Drift along emerald canals, tranquil palm-shaded lagoons, and traditional village shores.',
    backgroundImage: '/images/hero-shikara.jpg',
    ctaText: 'Book Now',
    ctaTarget: '#rides'
  },
  shikara: {
    name: 'Private Alleppey Shikara',
    subtitle: 'Backwater Day Cruises',
    tagline: 'Private Shikara Rides Operated by Local Boat Owners',
    description: 'Alleppey Shikara is a local booking service. We arrange private Shikara rides operated by local boat owners in Alleppey across village canals and Vembanad Lake.',
    capacity: 'Up to 6 Guests',
    capacityDetails: 'Base price covers up to 6 guests per boat.',
    basePrice: '₹2,000',
    priceUnit: 'for 2 hours (entire boat, up to 6 guests)',
    priceNote: '2 hours ₹2,000, 3 hours ₹3,000, 4 hours ₹4,000 per boat (up to 6 guests).',
    timings: 'Morning: 06:00 AM – 10:00 AM | Afternoon & Sunset: 03:30 PM – 06:30 PM',
    durationOptions: [
      {
        id: 'dur-2h',
        name: '2 Hours Canal Glimpse',
        duration: '2 Hours',
        price: '₹2,000',
        popular: false,
        highlight: 'Short canal ride',
        description: 'Cruises through Punnamada Lake and narrow village canals.'
      },
      {
        id: 'dur-3h',
        name: '3 Hours Classic Backwaters & Lake Cruise',
        duration: '3 Hours',
        price: '₹3,000',
        popular: false,
        highlight: 'Canals & Vembanad Lake',
        description: 'Combines village canal exploration with open Vembanad Lake cruising.'
      },
      {
        id: 'dur-4h',
        name: '4 Hours Backwaters Explorer',
        duration: '4 Hours',
        price: '₹4,000',
        popular: false,
        highlight: 'Extended route',
        description: 'Extended cruise covering Kainakary canals, water lily ponds, and below-sea-level paddy fields.'
      }
    ],
    amenities: [
      'Plush, deep-cushioned seating & backrests',
      'Natural woven bamboo roll-up weather blinds',
      'Certified adult & child life jackets for all guests',
      'Local captain for backwater canal navigation',
      'Ultra-silent, eco-compliant four-stroke engine & bamboo pole paddle',
      'Complimentary bottled mineral water & welcome tender coconut',
      'Binoculars available for bird watching',
      'First-aid medical safety kit onboard',
      'Phone charging ports & optional Bluetooth speaker'
    ],
    departureLocation: 'Punnamada Finishing Point Jetty, Alappuzha (Alleppey), Kerala'
  },
  gallery: [
    {
      id: 'gal-1',
      title: 'Aerial View of Alleppey Waterways',
      caption: 'Serpentine canals, lush emerald paddy fields, and houseboats winding through the heart of Kuttanad.',
      imageUrl: '/images/gallery/gallery-aerial-backwaters.jpg',
      category: 'Aerial',
      sortOrder: 1
    },
    {
      id: 'gal-2',
      title: 'Golden Sunset over Vembanad Lake',
      caption: 'Magical glowing crimson sunset reflecting across the tranquil waters during our evening Shikara cruise.',
      imageUrl: '/images/gallery/gallery-crimson-sunset.jpg',
      category: 'Sunset',
      sortOrder: 2
    },
    {
      id: 'gal-3',
      title: 'Morning Village Life & Coconut Palms',
      caption: 'Authentic riverside village morning with locals walking along palm-fringed paddy embankments.',
      imageUrl: '/images/gallery/gallery-village-morning.jpg',
      category: 'Village Life',
      sortOrder: 3
    },
    {
      id: 'gal-4',
      title: 'Narrow Bamboo & Palm Canopy Canals',
      caption: 'Navigating intimate, shallow village tributaries under dense greenery where large houseboats cannot enter.',
      imageUrl: '/images/gallery/gallery-narrow-canal-canopy.jpg',
      category: 'Canals',
      sortOrder: 4
    },
    {
      id: 'gal-5',
      title: 'Wooden Shikara on Mirror-Calm Waters',
      caption: 'Handcrafted wooden Shikara boat with comfortable cushioned seating moored on the serene open lake.',
      imageUrl: '/images/gallery/gallery-lake-shikara.jpg',
      category: 'Shikara',
      sortOrder: 5
    },
    {
      id: 'gal-6',
      title: 'Traditional Punting Boatman',
      caption: 'Master boatman gliding a wooden country canoe with bamboo pole through crystal-clear reflections.',
      imageUrl: '/images/gallery/gallery-canoe-reflections.jpg',
      category: 'Culture',
      sortOrder: 6
    },
    {
      id: 'gal-7',
      title: 'Water Hyacinth Blooms & Moored Houseboats',
      caption: 'A scenic carpet of floating green water lilies and traditional kettuvallam houseboats along the canal banks.',
      imageUrl: '/images/gallery/gallery-hyacinth-waterway.jpg',
      category: 'Nature',
      sortOrder: 7
    },
    {
      id: 'gal-8',
      title: 'Tropical Village Waterway & Footbridge',
      caption: 'Gliding past rustic low village footbridges and secluded backwater homes shaded by coconut groves.',
      imageUrl: '/images/gallery/gallery-tropical-canal.jpg',
      category: 'Canals',
      sortOrder: 8
    },
    {
      id: 'gal-9',
      title: 'Village Boat Stand & Country Craft',
      caption: 'Traditional wooden boats resting at a peaceful riverside jetty in the gentle afternoon breeze.',
      imageUrl: '/images/gallery/gallery-village-jetty.jpg',
      category: 'Jetty',
      sortOrder: 9
    },
    {
      id: 'gal-10',
      title: 'Solitary Sunset Paddle on the Lake',
      caption: 'Quiet twilight reflections as a lone boatman paddles across the calm open waters at dusk.',
      imageUrl: '/images/gallery/gallery-sunset-canoe.jpg',
      category: 'Sunset',
      sortOrder: 10
    }
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'What is a Shikara and how is it different from a large Houseboat?',
      answer: 'A Shikara is a traditional wooden boat with open sides and cushioned seating designed for daytime backwater cruising. Because of its compact size, a Shikara can glide through narrow canals and under low footbridges where large houseboats cannot fit.',
      sortOrder: 1
    },
    {
      id: 'faq-2',
      question: 'How many guests can a Shikara accommodate?',
      answer: 'The base boat fare covers up to 6 guests (with extra guest option up to 10 guests at ₹100 per person per hour). All rides arranged by Alleppey Shikara are private and operated by local boat owners.',
      sortOrder: 2
    },
    {
      id: 'faq-3',
      question: 'What are the cruise timings?',
      answer: 'Daily slots depart at 6:00 AM, 9:00 AM, 12:00 PM, and 3:30 PM.',
      sortOrder: 3
    },
    {
      id: 'faq-4',
      question: 'Can we stop for food or refreshments?',
      answer: 'Yes. On request, the captain can stop at a lakeside stall or village eatery during the cruise. Food and drinks are paid directly at the stop.',
      sortOrder: 4
    },
    {
      id: 'faq-5',
      question: 'What safety gear is available onboard?',
      answer: 'Life jackets are provided onboard for passengers.',
      sortOrder: 5
    },
    {
      id: 'faq-6',
      question: 'Where is the boarding point?',
      answer: 'Rides depart from Finishing Point, Alleppey, Kerala.',
      sortOrder: 6
    }
  ],
  food: [
    {
      id: 'food-1',
      name: 'Kerala Karimeen Pollichathu',
      description: 'Fresh backwater Pearl Spot fish marinated in a rich blend of shallots, ginger, garlic, and Kerala spices, slow-roasted wrapped inside fresh banana leaf.',
      price: '₹450',
      category: 'Signature Seafood',
      imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
      isAvailable: true
    },
    {
      id: 'food-2',
      name: 'Backwater Prawns Fry (Chemmeen)',
      description: 'Succulent jumbo lake prawns tossed in roasted pepper, crushed curry leaves, kokum, and crisp coconut shards.',
      price: '₹480',
      category: 'Signature Seafood',
      imageUrl: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=800&q=80',
      isAvailable: true
    },
    {
      id: 'food-3',
      name: 'Traditional Kerala Banana Leaf Sadhya',
      description: 'Fragrant red rice served on banana leaf with sambar, avial, thoran, pulissery, mango pickle, pappadam, and sweet payasam dessert.',
      price: '₹320',
      category: 'Traditional Meals',
      imageUrl: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80',
      isAvailable: true
    },
    {
      id: 'food-4',
      name: 'Kuttanadan Chicken Roast',
      description: 'Country chicken pan-roasted with hand-ground spices, caramelized onions, green chilies, and fresh curry leaves.',
      price: '₹360',
      category: 'Traditional Meals',
      imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
      isAvailable: true
    },
    {
      id: 'food-5',
      name: 'Hot Pazham Pori & Masala Chai',
      description: 'Kerala gold standard: ripe sweet Nendran banana slices dipped in batter and fried to golden perfection, served with freshly brewed cardamom tea.',
      price: '₹120',
      category: 'Snacks & Beverages',
      imageUrl: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?auto=format&fit=crop&w=800&q=80',
      isAvailable: true
    },
    {
      id: 'food-6',
      name: 'Fresh Chilled Tender Coconut',
      description: 'Naturally sweet and hydrating fresh backwater tender coconut, cut and served directly onboard with an eco-straw.',
      price: '₹80',
      category: 'Snacks & Beverages',
      imageUrl: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?auto=format&fit=crop&w=800&q=80',
      isAvailable: true
    }
  ]
};

// Helper to fix image URLs if uploaded to CMS (e.g. /uploads/...)
export function resolveImageUrl(url) {
  if (!url) return '';
  if (url.startsWith('/uploads/')) {
    return `${CMS_URL}${url}`;
  }
  return url;
}

// Fetch all website content
export async function fetchContent() {
  try {
    const res = await fetch(`${CMS_URL}/api/content`, {
      headers: { 'Accept': 'application/json' }
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();
    return {
      settings: data.settings || FALLBACK_CONTENT.settings,
      hero: data.hero || FALLBACK_CONTENT.hero,
      shikara: data.shikara || FALLBACK_CONTENT.shikara,
      gallery: (data.gallery && data.gallery.length > 0) ? data.gallery : FALLBACK_CONTENT.gallery,
      faqs: (data.faqs && data.faqs.length > 0) ? data.faqs : FALLBACK_CONTENT.faqs,
      food: (data.food && data.food.length > 0) ? data.food : FALLBACK_CONTENT.food,
    };
  } catch (err) {
    console.warn('CMS API offline or unreachable, using fallback content:', err.message);
    return FALLBACK_CONTENT;
  }
}

// Submit Booking Enquiry
export async function submitBooking(bookingData) {
  const res = await fetch(`${CMS_URL}/api/bookings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(bookingData)
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Failed to submit booking inquiry');
  }
  return data;
}
