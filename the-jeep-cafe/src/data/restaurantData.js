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
  restaurantName: 'THE JEEP CAFE',
  location: 'Balangoda, Sri Lanka',
  /**
   * Populate phoneHref (e.g. 'tel:+94...') when the official venue phone number is provided.
   * When null, the Call Us CTA scrolls smoothly to the #contact section.
   */
  phoneHref: null,
  phoneDisplay: null,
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
    },
    secondary: {
      src: '/images/interior/terrace-dining-wall-logo.jpg',
      alt: 'Interior dining space showing THE JEEP wall emblem and scenic terrace view',
      caption: 'Indoor Lounge & Terrace',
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

export const UPCOMING_SECTIONS = [
  {
    id: 'menu',
    eyebrow: 'Culinary Menu',
    title: 'Starters, Soups, Noodles & Specialties',
    subtitle:
      'Authentic Sri Lankan & Asian kitchen classics priced in LKR — interactive category menu arriving in the next section build.',
  },
  {
    id: 'gallery',
    eyebrow: 'Atmosphere & Plates',
    title: 'Inside The Jeep Cafe',
    subtitle:
      'Explore our open-air forest balcony, A-frame glass lounge, and freshly plated dishes — curated visual gallery arriving in the next section build.',
  },
  {
    id: 'contact',
    eyebrow: 'Visit & Connect',
    title: 'Find Us in Balangoda',
    subtitle:
      'Directions, opening hours, and direct telephone booking details will be presented here in the upcoming contact & footer build.',
  },
]
