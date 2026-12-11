/**
 * Official Design Tokens for THE JEEP CAFE (Balangoda, Sri Lanka).
 * Single source of truth for palette, typography, borders, gradients, motion, and authentic logo assets.
 */

export const BRAND_COLORS = [
  {
    id: 'canvas',
    name: 'Primary Background',
    token: '--color-canvas',
    tailwindClass: 'bg-canvas',
    hex: '#100D0A',
    role: 'Deep roasted obsidian canvas and primary page backdrop.',
  },
  {
    id: 'surface',
    name: 'Secondary Background',
    token: '--color-surface',
    tailwindClass: 'bg-surface',
    hex: '#21170F',
    role: 'Elevated dark mahogany surfaces, cards, navigation bars, and footer.',
  },
  {
    id: 'espresso',
    name: 'Dark Brown',
    token: '--color-espresso',
    tailwindClass: 'bg-espresso',
    hex: '#332319',
    role: 'Warm espresso accents, subtle panel highlights, and active surface states.',
  },
  {
    id: 'gold',
    name: 'Gold Accent',
    token: '--color-gold',
    tailwindClass: 'text-gold / bg-gold',
    hex: '#C9A66B',
    role: 'Primary CTA buttons, minimal ornamental hairlines, and key highlights.',
  },
  {
    id: 'gold-light',
    name: 'Light Gold',
    token: '--color-gold-light',
    tailwindClass: 'text-gold-light',
    hex: '#E3C58F',
    role: 'Interactive hover states, luminous accents, and active focus indicators.',
  },
  {
    id: 'cream',
    name: 'Warm Cream',
    token: '--color-cream',
    tailwindClass: 'text-cream',
    hex: '#F2EDE4',
    role: 'Primary headings, body copy, and high-contrast editorial typography.',
  },
];

export const BRAND_TYPOGRAPHY = {
  display: {
    family: 'Cormorant Garamond',
    fallback: 'Georgia, serif',
    cssVar: '--font-display',
    tailwindClass: 'font-display',
    weights: ['400', '500', '600', '700'],
    usage: 'Hero titles, section headings, editorial quotes, and featured dish titles.',
  },
  body: {
    family: 'DM Sans',
    fallback: 'system-ui, sans-serif',
    cssVar: '--font-sans',
    tailwindClass: 'font-sans',
    weights: ['400', '500', '600', '700'],
    usage: 'Navigation, eyebrows, descriptions, menu pricing, buttons, and metadata.',
  },
  scale: [
    {
      label: 'Display XL (Hero)',
      className: 'font-display text-5xl sm:text-6xl font-semibold tracking-tight leading-[1.05]',
      sample: 'Crafted in the Hills of Balangoda',
      spec: '48–60px · Cormorant Garamond 600',
    },
    {
      label: 'Display L (Section)',
      className: 'font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.12]',
      sample: 'Signature Plates & Fresh Brews',
      spec: '30–36px · Cormorant Garamond 600',
    },
    {
      label: 'Heading M (Card / Sub-section)',
      className: 'font-display text-2xl font-medium leading-snug',
      sample: 'Open-Air Canopy & A-Frame Lounge',
      spec: '24px · Cormorant Garamond 500',
    },
    {
      label: 'Eyebrow / Micro Label',
      className: 'font-sans text-xs font-medium uppercase tracking-[0.22em] text-gold',
      sample: 'Est. Balangoda · Sri Lanka',
      spec: '12px · DM Sans 500 · +0.22em tracking',
    },
    {
      label: 'Body Regular',
      className: 'font-sans text-base leading-relaxed text-cream/85',
      sample:
        'A warm roadside sanctuary combining bold Jeep heritage with Sri Lankan hospitality, sizzling platters, and fresh island coolers.',
      spec: '16px · DM Sans 400 · 1.625 line-height',
    },
    {
      label: 'Body Small / Caption',
      className: 'font-sans text-sm leading-normal text-cream-muted',
      sample: 'Prepared fresh to order · 30 min serving time on Glass Noodles',
      spec: '14px · DM Sans 400',
    },
  ],
};

export const BRAND_SURFACES = {
  gradients: [
    {
      name: 'Ambient Canopy Glow',
      value:
        'radial-gradient(ellipse 85% 55% at 50% 0%, rgba(51,35,25,0.42), rgba(33,23,15,0.28) 45%, #100D0A 100%)',
      usage: 'Hero & header background depth',
    },
    {
      name: 'Mahogany Card Surface',
      value:
        'linear-gradient(145deg, rgba(51,35,25,0.55) 0%, rgba(33,23,15,0.92) 55%, rgba(16,13,10,0.98) 100%)',
      usage: 'Featured cards & elevated panels',
    },
    {
      name: 'Gold Hairline Rule',
      value: 'linear-gradient(90deg, transparent 0%, rgba(201,166,107,0.55) 50%, transparent 100%)',
      usage: 'Section dividers and understated framing',
    },
  ],
  borders: {
    subtle: '1px solid rgba(242, 237, 228, 0.08)',
    gold: '1px solid rgba(201, 166, 107, 0.24)',
    goldStrong: '1px solid rgba(227, 197, 143, 0.48)',
  },
};

export const BRAND_MOTION = {
  easeLuxury: [0.22, 1, 0.36, 1],
  durationFast: 0.24,
  durationBase: 0.45,
  durationSlow: 0.7,
};

export const LOGO_ASSETS = {
  original: {
    src: '/images/branding/the-jeep-cafe-logo-original.png',
    sourceFilename: 'media_1797008196768_5d870011.png',
    width: 1024,
    height: 341,
    dimensions: '1024 × 341 px',
    label: 'Original Signboard Master',
    description: 'Exact unmodified raster of the physical shop-front signage on pure black.',
  },
  main: {
    src: '/images/branding/logo-main.png',
    webpSrc: '/images/branding/logo-main.webp',
    width: 618,
    height: 312,
    dimensions: '618 × 312 px',
    label: 'Main Website Logo',
    description: 'Transparent full lockup (Jeep grille crest + THE JEEP - cafe —) for desktop navbar & hero.',
  },
  footer: {
    src: '/images/branding/logo-footer.png',
    webpSrc: '/images/branding/logo-footer.webp',
    width: 642,
    height: 334,
    dimensions: '642 × 334 px',
    label: 'Footer Logo',
    description: 'Transparent full lockup with balanced breathing margin for spacious footer lockups.',
  },
  mobile: {
    src: '/images/branding/logo-mobile.png',
    webpSrc: '/images/branding/logo-mobile.webp',
    width: 618,
    height: 203,
    dimensions: '618 × 203 px',
    label: 'Mobile Logo',
    description: 'Compact horizontal wordmark crop (THE JEEP - cafe —) preserving legibility in compact headers.',
  },
  emblem: {
    src: '/images/branding/logo-emblem.png',
    webpSrc: '/images/branding/logo-emblem.webp',
    width: 214,
    height: 110,
    dimensions: '214 × 110 px',
    label: 'Original Grille Emblem',
    description: 'Standalone 7-slot Jeep grille emblem isolated from the upper signboard.',
  },
  favicon: {
    src: '/favicon/favicon.png',
    appleTouchSrc: '/favicon/apple-touch-icon.png',
    dimensions: '32 × 32 / 64 × 64 / 180 × 180 px',
    label: 'Browser Favicon',
    description: 'Original cream Jeep grille emblem centered on a #100D0A tile with subtle gold hairline.',
  },
  signboardReference: {
    closeup: '/images/branding/shopfront-signboard-closeup.jpg',
    exterior: '/images/branding/shopfront-signboard-exterior.jpg',
  },
};
