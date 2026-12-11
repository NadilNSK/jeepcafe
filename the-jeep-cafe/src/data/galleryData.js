/**
 * Verified photo gallery inventory for THE JEEP CAFE (Balangoda, Sri Lanka).
 * Every photograph comes strictly from the supplied restaurant image collection
 * and is categorized strictly by what is visually depicted in the image.
 */

export const GALLERY_SECTION_CONTENT = {
  eyebrow: '04 — THE EXPERIENCE',
  headline: 'Moments at The Jeep Cafe.',
  description: 'Explore the food, atmosphere and spaces that make every visit special.',
}

export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'food-drinks', label: 'Food & Drinks' },
  { id: 'interior', label: 'Restaurant Interior' },
  { id: 'exterior', label: 'Restaurant Exterior' },
  { id: 'atmosphere', label: 'Atmosphere' },
]

export const GALLERY_ITEMS = [
  // Featured Exterior & Branding Signboard
  {
    id: 'ext-shopfront-exterior',
    category: 'exterior',
    categoryLabel: 'Restaurant Exterior',
    title: 'The Jeep Cafe Shopfront',
    caption:
      'Street-facing view showing the corrugated facade, official signboard, serving awning, and illuminated milkshake & snack displays.',
    src: '/images/branding/shopfront-signboard-exterior.jpg',
    alt: 'Exterior view of THE JEEP CAFE storefront in Balangoda with signboard and display lightboxes',
    width: 224,
    height: 298,
    featured: true,
  },
  // Featured Scenic Atmosphere
  {
    id: 'atm-balcony-forest-view',
    category: 'atmosphere',
    categoryLabel: 'Atmosphere',
    title: 'Open-Air Canopy Terrace',
    caption:
      'Covered balcony dining overlooking Balangoda greenery, lit by warm Edison bulbs with a chilled lime cooler.',
    src: '/images/interior/balcony-terrace-forest-view.jpg',
    alt: 'Open-air covered balcony dining area overlooking green foliage at THE JEEP CAFE',
    width: 224,
    height: 298,
    featured: true,
  },
  // Featured Dish
  {
    id: 'food-seafood-rice-closeup',
    category: 'food-drinks',
    categoryLabel: 'Food & Drinks',
    title: 'Mixed Fried Rice with Prawn',
    caption:
      'Plated mixed fried rice topped with prawn, sliced sausages, shredded cabbage, lettuce, and cucumber.',
    src: '/images/food/seafood-mixed-fried-rice-closeup.jpg',
    alt: 'Close-up of mixed fried rice topped with prawn and fresh vegetables on a dark speckled plate',
    width: 219,
    height: 156,
    featured: true,
  },
  // Interior
  {
    id: 'int-aframe-lounge',
    category: 'interior',
    categoryLabel: 'Restaurant Interior',
    title: 'A-Frame Glass Lounge',
    caption:
      'Pitched A-frame roofline with floor-to-ceiling windows looking out onto trees, plush dark sofas, and group seating.',
    src: '/images/interior/aframe-lounge-glass-windows.jpg',
    alt: 'Inside the A-frame glass-walled lounge with dark sofas and group dining table',
    width: 202,
    height: 270,
    featured: true,
  },
  {
    id: 'food-nasi-goreng-egg',
    category: 'food-drinks',
    categoryLabel: 'Food & Drinks',
    title: 'Spiced Fried Rice with Egg',
    caption:
      'Fried rice served with a black-peppered sunny-side-up egg, red bell pepper rings, and fresh pineapple wedges.',
    src: '/images/food/nasi-goreng-egg-pineapple.jpg',
    alt: 'Spiced fried rice garnished with a fried egg, red bell pepper rings, and pineapple wedges',
    width: 219,
    height: 156,
  },
  {
    id: 'int-terrace-wall-logo',
    category: 'interior',
    categoryLabel: 'Restaurant Interior',
    title: 'Terrace & Main Dining Room',
    caption:
      'Open-air seating flowing indoors beside concrete pillars, warm pendant lights, and the THE JEEP wall emblem.',
    src: '/images/interior/terrace-dining-wall-logo.jpg',
    alt: 'Covered terrace and indoor dining room featuring the THE JEEP wall plaque',
    width: 219,
    height: 156,
  },
  {
    id: 'food-crispy-chicken-capsicum',
    category: 'food-drinks',
    categoryLabel: 'Food & Drinks',
    title: 'Stir-Fried Chicken & Capsicum',
    caption:
      'Seasoned crispy chicken bites tossed with green capsicum, onions, and dried red chilies over crisp lettuce.',
    src: '/images/food/crispy-stir-fried-chicken-capsicum.jpg',
    alt: 'Crispy stir-fried chicken with green capsicum, onions, and dried chilies on a white plate',
    width: 219,
    height: 183,
  },
  {
    id: 'atm-table-condiments-spread',
    category: 'atmosphere',
    categoryLabel: 'Atmosphere',
    title: 'Lounge Dining & House Condiments',
    caption:
      'Freshly served fried rice platter paired with three condiment bowls, cutlery tray, and a chilled lime cooler in the lounge.',
    src: '/images/food/mixed-fried-rice-condiments-table.jpg',
    alt: 'Dining table in the lounge featuring fried rice, three condiment bowls, and lime juice',
    width: 219,
    height: 366,
  },
  {
    id: 'ext-shopfront-front-angle',
    category: 'exterior',
    categoryLabel: 'Restaurant Exterior',
    title: 'Front Entrance & Serving Window',
    caption:
      'Front-angled view of the cafe awning, pastry display glass, dark steel railing, and overhead signage.',
    src: '/images/branding/shopfront-signboard-front-angle.jpg',
    alt: 'Front angle of THE JEEP CAFE entrance, serving window, and outdoor lighting',
    width: 224,
    height: 298,
  },
  {
    id: 'food-devilled-sweet-sour',
    category: 'food-drinks',
    categoryLabel: 'Food & Drinks',
    title: 'Glazed Chicken & Bell Peppers',
    caption:
      'Caramelized glazed chicken chunks with pineapple, tomatoes, onions, and bell peppers served on lettuce.',
    src: '/images/food/devilled-sweet-sour-chicken.jpg',
    alt: 'Glazed chicken pieces tossed with pineapple, tomato, and bell peppers on a dark plate',
    width: 203,
    height: 152,
  },
  {
    id: 'int-main-hall-staircase',
    category: 'interior',
    categoryLabel: 'Restaurant Interior',
    title: 'Dining Hall & Mezzanine Stairs',
    caption:
      'Industrial concrete columns, wooden slat ceiling, warm pendant lights, and black steel stairs leading upstairs.',
    src: '/images/interior/main-dining-hall-staircase.jpg',
    alt: 'Ground floor dining hall showing tables, industrial columns, and metal staircase',
    width: 202,
    height: 360,
  },
  {
    id: 'food-crispy-calamari-rings',
    category: 'food-drinks',
    categoryLabel: 'Food & Drinks',
    title: 'Crispy Battered Platter & Onion Rings',
    caption:
      'Golden crispy battered platter topped generously with fresh red onion rings and a lime wedge.',
    src: '/images/food/crispy-calamari-onion-rings.jpg',
    alt: 'Crispy battered platter topped with raw red onion rings and fresh lime wedge',
    width: 202,
    height: 360,
  },
  {
    id: 'ext-takeaway-pastry-counter',
    category: 'exterior',
    categoryLabel: 'Restaurant Exterior',
    title: 'Bakery & Takeaway Counter',
    caption:
      'Glass takeaway counter stocked with fresh breads and baked snacks beside the outdoor stairs and cooler.',
    src: '/images/restaurant/takeaway-pastry-counter-exterior.jpg',
    alt: 'Outdoor takeaway and pastry display counter with staff and seating steps',
    width: 219,
    height: 183,
  },
  {
    id: 'atm-devilled-meat-spread',
    category: 'atmosphere',
    categoryLabel: 'Atmosphere',
    title: 'Group Dinner Spread',
    caption:
      'Shared dining table featuring a glossy Sri Lankan devilled meat platter with curry leaves alongside fried rice dishes.',
    src: '/images/food/devilled-meat-platter-spread.jpg',
    alt: 'Shared dinner table with glossy devilled meat platter and fried rice dishes',
    width: 202,
    height: 270,
  },
  {
    id: 'food-chicken-fried-rice',
    category: 'food-drinks',
    categoryLabel: 'Food & Drinks',
    title: 'Shredded Chicken Fried Rice',
    caption:
      'Generous platter of fried rice tossed with shredded chicken, julienned carrots, green onions, and seasoned bites.',
    src: '/images/food/chicken-fried-rice.jpg',
    alt: 'Platter of fried rice with shredded chicken, carrots, and spring onions',
    width: 224,
    height: 298,
  },
  {
    id: 'int-evening-lights',
    category: 'interior',
    categoryLabel: 'Restaurant Interior',
    title: 'Evening Dining Ambience',
    caption:
      'Warm evening lighting across the main dining room, buffet counter, and illuminated rear THE JEEP signage.',
    src: '/images/interior/evening-dining-hall-lights.jpg',
    alt: 'Evening dining room lit with warm ceiling bulbs and THE JEEP wall logo',
    width: 202,
    height: 360,
  },
  {
    id: 'food-fresh-lime-juice',
    category: 'food-drinks',
    categoryLabel: 'Food & Drinks',
    title: 'Fresh Lime Juice',
    caption:
      'Tall chilled glass of freshly squeezed lime juice garnished with a lime wheel.',
    src: '/images/food/fresh-lime-juice.jpg',
    alt: 'Tall glass of fresh lime juice with a lime slice on a dark dining table',
    width: 219,
    height: 366,
  },
  {
    id: 'ext-side-building-sign',
    category: 'exterior',
    categoryLabel: 'Restaurant Exterior',
    title: 'Side Facade & Emblem Sign',
    caption:
      'Side view of the cafe building with corrugated overhang, trees, and circular Jeep grille wall sign.',
    src: '/images/restaurant/exterior-side-building-sign.jpg',
    alt: 'Side exterior of THE JEEP CAFE showing circular Jeep grille sign and greenery',
    width: 219,
    height: 156,
  },
  {
    id: 'food-mixed-rice-chopsuey',
    category: 'food-drinks',
    categoryLabel: 'Food & Drinks',
    title: 'Mixed Rice & Vegetable Stir-Fry',
    caption:
      'Black square plate of mixed fried rice accompanied by sautéed vegetables and crispy pieces.',
    src: '/images/food/mixed-rice-chopsuey-plate.jpg',
    alt: 'Mixed fried rice served alongside sautéed vegetables on a square black plate',
    width: 202,
    height: 152,
  },
  {
    id: 'atm-lounge-drinks',
    category: 'atmosphere',
    categoryLabel: 'Atmosphere',
    title: 'Mint Lime & Watermelon Coolers',
    caption:
      'Two chilled fresh beverages served in the lounge area — crushed mint lime cooler and fresh watermelon juice.',
    src: '/images/food/fresh-lime-mint-watermelon-drinks.jpg',
    alt: 'Mint lime cooler and fresh watermelon juice served on a lounge table',
    width: 202,
    height: 270,
  },
  {
    id: 'food-spicy-rice-condiments',
    category: 'food-drinks',
    categoryLabel: 'Food & Drinks',
    title: 'Spiced Fried Rice & Chili Sambol',
    caption:
      'Fried rice served with shrimp, crisp lettuce, and dual house chili & green chili condiment bowls.',
    src: '/images/food/spicy-shrimp-fried-rice-condiments.jpg',
    alt: 'Spiced fried rice with shrimp served alongside red and green chili condiment bowls',
    width: 202,
    height: 270,
  },
  {
    id: 'ext-signboard-closeup',
    category: 'exterior',
    categoryLabel: 'Restaurant Exterior',
    title: 'Original Shop-Front Signboard',
    caption:
      'Close-up of the official 3D Jeep grille emblem and THE JEEP cafe lettering mounted on corrugated cladding.',
    src: '/images/branding/shopfront-signboard-closeup.jpg',
    alt: 'Close-up of the physical THE JEEP cafe shop-front signboard',
    width: 224,
    height: 298,
  },
  {
    id: 'food-seafood-rice-prawn',
    category: 'food-drinks',
    categoryLabel: 'Food & Drinks',
    title: 'Seafood Fried Rice Platter',
    caption:
      'Full platter of fried rice garnished with king prawn, sliced sausages, purple cabbage, lettuce, and cucumber.',
    src: '/images/food/seafood-mixed-fried-rice-prawn.jpg',
    alt: 'Seafood fried rice platter garnished with prawn, lettuce, and cucumber slices',
    width: 219,
    height: 275,
  },
]
