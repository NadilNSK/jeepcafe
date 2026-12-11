/**
 * Core navigation, hero, and venue configuration for THE JEEP CAFE (Balangoda, Sri Lanka).
 */

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'our-story', label: 'Our Story' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
]

export const CONTACT_INFO = {
  restaurantName: 'The Jeep Cafe',
  location: 'Balangoda, Sri Lanka',
  addressLine1: 'Colombo - Ratnapura - Wellawaya - Batticaloa Road,',
  addressLine2: 'Balangoda 70100, Sri Lanka.',
  fullAddress:
    'Colombo - Ratnapura - Wellawaya - Batticaloa Road, Balangoda 70100, Sri Lanka.',
  phoneDisplay: '0452 289 760',
  phoneInternational: '+94 45 228 9760',
  phoneHref: 'tel:+94452289760',
  plusCode: 'JMMX+JJ Balangoda',
  rating: '4.7 / 5',
  reviewsCount: 106,
  averagePrice: 'LKR 1,000–2,000 per person',
  closingTime: 'Listed closing time: 10 PM',
  serviceOptions: ['Dine-in', 'Takeaway', 'Delivery'],
  directionsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Jeep+Cafe+Balangoda',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=The+Jeep+Cafe+Balangoda+Sri+Lanka&t=&z=16&ie=UTF8&iwloc=&output=embed',
  fallbackPreviewImage: {
    src: '/images/branding/shopfront-signboard-exterior.jpg',
    alt: 'THE JEEP CAFE storefront in Balangoda, Sri Lanka',
    width: 224,
    height: 298,
  },
}

export const CONTACT_SECTION_CONTENT = {
  eyebrow: '05 — COME FIND US',
  headline: 'Your Table Is Waiting.',
  description:
    'Drop by The Jeep Cafe for delicious food, a relaxing atmosphere and memorable moments with family and friends.',
}

export const FOOTER_CONTENT = {
  brandIntro: 'Good food. Golden moments. Experience The Jeep Cafe in Balangoda.',
  visitLines: [
    'Balangoda, Sri Lanka.',
    'Listed closing time: 10 PM.',
    'Dine-in, Takeaway and Delivery.',
  ],
}

export const HERO_CONTENT = {
  eyebrow: 'Balangoda, Sri Lanka',
  headlineLineOne: 'Good Food.',
  headlineLineTwoPrefix: 'Golden',
  headlineLineTwoSuffix: 'Moments.',
  description:
    'Experience delicious food, warm hospitality and memorable moments at The Jeep Cafe, Balangoda.',
  primaryCta: {
    label: 'Explore Our Menu',
    targetId: 'menu',
  },
  secondaryCta: {
    label: 'Discover Our Place',
    targetId: 'our-story',
  },
  backgroundImage: {
    src: '/images/food/seafood-mixed-fried-rice-closeup.jpg',
    alt: 'Signature fried rice platter served at THE JEEP CAFE in Balangoda',
    width: 219,
    height: 156,
  },
}

export const OUR_STORY_CONTENT = {
  eyebrow: 'Our Story',
  headline: 'Made for Good Company.',
  introduction:
    'More than a meal — a place to slow down, relax and enjoy delicious food with family and friends.',
  paragraphs: [
    'Located in Balangoda, Sri Lanka, The Jeep Cafe brings together distinctive Jeep-inspired character, genuine local hospitality, and relaxed dining—whether you are stopping in for coffee and quick bites or gathering around the table for dinner.',
    'Take a seat on the open-air covered terrace overlooking lush green trees, unwind in the glass-walled A-frame lounge, or dine beneath warm indoor pendant lights while enjoying freshly prepared starters, soups, noodle dishes, rice platters, signature milkshakes, and counter bakes.',
  ],
  images: {
    primary: {
      src: '/images/interior/balcony-terrace-forest-view.jpg',
      alt: 'Open-air covered terrace dining overlooking lush greenery at THE JEEP CAFE in Balangoda',
      caption: 'Open-Air Canopy Terrace · Balangoda',
      width: 224,
      height: 298,
    },
    secondary: {
      src: '/images/interior/terrace-dining-wall-logo.jpg',
      alt: 'Interior dining space showing THE JEEP wall emblem and scenic terrace view',
      caption: 'Indoor Lounge & Terrace',
      width: 219,
      height: 156,
    },
  },
  highlights: [
    {
      id: 'rating',
      label: 'Google Rating',
      numericValue: 4.7,
      decimals: 1,
      suffix: ' / 5',
      icon: 'Star',
    },
    {
      id: 'reviews',
      label: 'Google Reviews',
      numericValue: 106,
      decimals: 0,
      suffix: '',
      icon: 'MessageSquare',
    },
    {
      id: 'price',
      label: 'Average Price',
      displayValue: 'LKR 1,000–2,000',
      subValue: 'per person',
      icon: 'Wallet',
    },
    {
      id: 'location',
      label: 'Location',
      displayValue: 'Balangoda, Sri Lanka',
      icon: 'MapPin',
    },
  ],
  features: [
    {
      id: 'dine-in',
      title: 'Dine-in',
      description: 'Open-air terrace, A-frame lounge & indoor tables',
      icon: 'Utensils',
    },
    {
      id: 'takeaway',
      title: 'Takeaway',
      description: 'Quick pickup from our fresh food & bakery counter',
      icon: 'ShoppingBag',
    },
    {
      id: 'delivery',
      title: 'Delivery',
      description: 'Convenient local delivery prepared fresh to order',
      icon: 'Bike',
    },
    {
      id: 'free-parking',
      title: 'Free Parking',
      description: 'Accessible on-site parking for guests',
      icon: 'Car',
    },
    {
      id: 'great-coffee',
      title: 'Great Coffee',
      description: 'Warm brewed café drinks to savor and unwind',
      icon: 'Coffee',
    },
    {
      id: 'great-desserts',
      title: 'Great Desserts',
      description: 'Special milkshakes and sweet counter treats',
      icon: 'CakeSlice',
    },
    {
      id: 'family-friendly',
      title: 'Family Friendly',
      description: 'Comfortable seating welcoming families and groups',
      icon: 'Users',
    },
  ],
}


