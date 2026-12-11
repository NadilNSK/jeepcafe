/**
 * Structured menu data for THE JEEP CAFE (Balangoda, Sri Lanka).
 * Sourced directly from the four supplied Google Maps menu screenshots and physical menu photo.
 * All prices are in Sri Lankan Rupees (LKR).
 */

export function formatLkrPrice(amount) {
  return `LKR ${Number(amount).toLocaleString('en-US')}`
}

export const MENU_SECTION_CONTENT = {
  eyebrow: 'OUR MENU',
  headline: 'Discover Our Flavours.',
  description:
    'Explore our selection of dishes and find something delicious to enjoy at The Jeep Cafe.',
  priceDisclaimer:
    'All prices are listed in Sri Lankan Rupees (LKR) and may be subject to change. Please confirm current availability and pricing directly with the restaurant.',
}

export const MENU_CATEGORIES = [
  {
    id: 'starters',
    label: 'Starters',
    eyebrow: 'To Begin',
    summary: 'Crispy starters, grilled chicken, fresh salads, and sharing platters.',
    icon: 'Flame',
    servingNote: null,
    featuredImage: {
      src: '/images/food/crispy-stir-fried-chicken-capsicum.jpg',
      alt: 'Crispy seasoned chicken starter platter with peppers and lettuce at THE JEEP CAFE',
      caption: 'Crispy seasoned plates & starters served at The Jeep Cafe',
      width: 219,
      height: 183,
    },
    supportingImages: [
      {
        src: '/images/food/crispy-calamari-onion-rings.jpg',
        alt: 'Crispy battered seafood platter garnished with fresh onion rings and lime',
        width: 202,
        height: 360,
      },
      {
        src: '/images/food/devilled-sweet-sour-chicken.jpg',
        alt: 'Glazed chicken starter dish with peppers and pineapple',
        width: 203,
        height: 152,
      },
    ],
    items: [
      { id: 'french-fries', name: 'French Fries', price: 950 },
      { id: 'grilled-chicken', name: 'Grilled Chicken', price: 1250 },
      { id: 'mixed-salad', name: 'Mixed Salad', price: 950 },
      { id: 'mixed-yum-salad', name: 'Mixed Yum Salad', price: 2650 },
      { id: 'mixed-grill', name: 'Mixed Grill', price: 6500 },
      { id: 'garlic-bread', name: 'Garlic Bread', price: 750 },
    ],
  },
  {
    id: 'soups',
    label: 'Soups',
    eyebrow: 'Warm Bowls',
    summary: 'Tom Yum broths, comforting cream soups, and classic hearty bowls.',
    icon: 'Soup',
    servingNote: null,
    featuredImage: {
      src: '/images/restaurant/printed-main-menu-starter-soup.jpg',
      alt: 'Printed Main Menu at THE JEEP CAFE showing Starter and Soup listings',
      caption: 'From our printed Main Menu — Starters & Soups in LKR',
      width: 224,
      height: 298,
    },
    supportingImages: [
      {
        src: '/images/interior/evening-dining-hall-lights.jpg',
        alt: 'Warm evening dining room atmosphere at THE JEEP CAFE',
        width: 202,
        height: 360,
      },
      {
        src: '/images/food/fresh-lime-mint-watermelon-drinks.jpg',
        alt: 'Freshly prepared beverages at THE JEEP CAFE',
        width: 202,
        height: 270,
      },
    ],
    items: [
      { id: 'seafood-tom-yum', name: 'Seafood Tom Yum', price: 1450 },
      { id: 'mixed-tom-yum', name: 'Mixed Tom Yum', price: 1350 },
      { id: 'chicken-tom-yum', name: 'Chicken Tom Yum', price: 1150 },
      { id: 'cream-of-chicken', name: 'Cream Of Chicken', price: 1150 },
      { id: 'chicken-egg-soup', name: 'Chicken Egg Soup', price: 1150 },
      { id: 'cream-of-corn', name: 'Cream Of Corn', price: 1250 },
      { id: 'vegetable-soup', name: 'Vegetable Soup', price: 950 },
      { id: 'chicken-soup', name: 'Chicken Soup', price: 1050 },
      { id: 'beef-soup', name: 'Beef Soup', price: 1550 },
    ],
  },
  {
    id: 'noodles',
    label: 'Noodles',
    eyebrow: 'Wok & Spices',
    summary: 'Classic tossed noodles and signature Mee Goreng varieties.',
    icon: 'UtensilsCrossed',
    servingNote: null,
    featuredImage: {
      src: '/images/food/mixed-fried-rice-condiments-table.jpg',
      alt: 'Table spread with freshly prepared main dish, house condiments, and lime cooler at THE JEEP CAFE',
      caption: 'Served fresh with house chili paste & table condiments',
      width: 219,
      height: 366,
    },
    supportingImages: [
      {
        src: '/images/food/spicy-shrimp-fried-rice-condiments.jpg',
        alt: 'Main table service with chili condiments at THE JEEP CAFE',
        width: 202,
        height: 270,
      },
      {
        src: '/images/food/devilled-meat-platter-spread.jpg',
        alt: 'Shared dining spread at THE JEEP CAFE in Balangoda',
        width: 202,
        height: 270,
      },
    ],
    items: [
      { id: 'egg-noodles', name: 'Egg Noodles', price: 950 },
      { id: 'chicken-noodles', name: 'Chicken Noodles', price: 1050 },
      {
        id: 'seafood-noodles',
        name: 'Seafood Noodles',
        price: 150,
        needsPriceConfirmation: true,
        priceFlagNote: 'Displayed as LKR 150 on Google Maps — confirm current price with the café.',
      },
      { id: 'mixed-noodles', name: 'Mixed Noodles', price: 1450 },
      { id: 'chicken-mee-goreng', name: 'Chicken Mee Goreng', price: 1350 },
      { id: 'seafood-mee-goreng', name: 'Seafood Mee Goreng', price: 1850 },
      { id: 'mixed-mee-goreng', name: 'Mixed Mee Goreng', price: 1750 },
      { id: 'beef-mee-goreng', name: 'Beef Mee Goreng', price: 1850 },
    ],
  },
  {
    id: 'glass-noodles',
    label: 'Glass Noodles',
    eyebrow: 'Prepared to Order',
    summary: 'Special glass noodle dishes freshly prepared with a 30-minute serving time.',
    icon: 'Clock',
    servingNote: '30 min serving time for all Glass Noodle dishes',
    featuredImage: {
      src: '/images/interior/terrace-dining-wall-logo.jpg',
      alt: 'Indoor and open-air terrace dining at THE JEEP CAFE in Balangoda',
      caption: 'Freshly prepared to order — relax on our terrace during the 30-minute prep',
      width: 219,
      height: 156,
    },
    supportingImages: [
      {
        src: '/images/food/fresh-lime-juice.jpg',
        alt: 'Chilled fresh lime juice served at THE JEEP CAFE',
        width: 219,
        height: 366,
      },
      {
        src: '/images/interior/aframe-lounge-glass-windows.jpg',
        alt: 'A-frame glass lounge seating at THE JEEP CAFE',
        width: 202,
        height: 270,
      },
    ],
    items: [
      { id: 'glass-noodles-egg', name: 'Egg', price: 3850, servingTime: '30 min serving time' },
      {
        id: 'glass-noodles-chicken',
        name: 'Chicken',
        price: 4150,
        servingTime: '30 min serving time',
      },
      {
        id: 'glass-noodles-seafood',
        name: 'Seafood',
        price: 4450,
        servingTime: '30 min serving time',
      },
      { id: 'glass-noodles-mixed', name: 'Mixed', price: 4450, servingTime: '30 min serving time' },
      { id: 'glass-noodles-beef', name: 'Beef', price: 4450, servingTime: '30 min serving time' },
    ],
  },
]
