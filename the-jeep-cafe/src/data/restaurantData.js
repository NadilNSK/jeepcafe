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

export const UPCOMING_SECTIONS = [
  {
    id: 'our-story',
    eyebrow: 'Our Story',
    title: 'Crafted in the Heart of Balangoda',
    subtitle:
      'Born from rugged character and warm Sri Lankan hospitality — full heritage story and dining spaces arriving in the next section build.',
  },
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
