# THE JEEP CAFE

Official web application workspace for **THE JEEP CAFE** — a restaurant and café located in **Balangoda, Sri Lanka**.

## Technology Stack

- **React** (`^19.3.1`)
- **Vite** (`^8.4.0`) with `@vitejs/plugin-react`
- **Tailwind CSS** (`^4.3.5`) via `@tailwindcss/vite`
- **Framer Motion** (`^15.0.2`)
- **Lucide React** (`^1.90.0`)
- **React Router DOM** (`^7.18.7`)
- **Oxlint** (`^1.94.0`) for linting

## Project Structure

```text
the-jeep-cafe/
├── public/
│   ├── images/
│   │   ├── branding/      # Original shop-front signboard photographs
│   │   ├── restaurant/    # Exterior architecture, takeaway counter, printed menu
│   │   ├── interior/      # A-frame lounge, balcony terrace, dining hall views
│   │   └── food/          # Fried rice platters, devilled dishes, calamari, fresh drinks
│   ├── favicon/
│   │   ├── favicon-32x32.png
│   │   ├── favicon.png
│   │   └── apple-touch-icon.png
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   └── menu-screenshots/  # Google Maps menu screenshots (Starter, Soup, Noodles, Glass Noodles)
│   ├── components/        # Reusable UI, layout (Navbar, Footer), brand, and page sections
│   ├── data/              # Structured menu, gallery, design tokens, and venue data
│   ├── hooks/             # Scroll state and active section hooks
│   ├── pages/             # HomePage and lazy-loaded DesignSystemPreview showcase
│   ├── styles/            # Global & Tailwind CSS v4 theme tokens
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
└── README.md
```

## Original Branding Rule

The actual physical shop-front signboard is the official brand identity of **THE JEEP CAFE**.

- **Original signboard master**: `media_1797008196768_5d870011.png` (`1024×341`, stored at `public/images/branding/the-jeep-cafe-logo-original.png`)
- **Shop-front reference photos**: `media_1797006771785_13b78b58.jpg` / `media_1797008248495_f6f3d893.jpg` (`shopfront-signboard-closeup.jpg`), `media_1797006771788_109392ce.jpg` (`shopfront-signboard-exterior.jpg`), and `unnamed (3).jpg` (`shopfront-signboard-front-angle.jpg`)
- **Prepared logo derivatives (alpha-extracted directly from the original master)**:
  - `public/images/branding/logo-main.png` (`618×312`) — Main desktop navbar & hero lockup
  - `public/images/branding/logo-footer.png` (`642×334`) — Footer lockup with generous breathing padding
  - `public/images/branding/logo-mobile.png` (`618×203`) — Compact horizontal wordmark (`THE JEEP - cafe —`) for mobile headers
  - `public/images/branding/logo-emblem.png` (`214×110`) — Standalone 7-slot Jeep front grille emblem
  - `public/favicon/favicon-32x32.png`, `favicon.png`, `apple-touch-icon.png` — Original cream Jeep grille emblem centered on `#100D0A`
- **Visual identity**:
  - Top emblem: Off-white/cream 7-slot Jeep front grille silhouette with round headlamps and indicator cutouts.
  - Primary wordmark: Bold uppercase serif **`THE JEEP`** in off-white/cream (`#FDEFD9`).
  - Secondary wordmark: Flowing cursive script **`cafe`** beneath `THE JEEP`, flanked by horizontal cream accent bars.
- **Strict guidelines**: Never invent a replacement logo, create a generic `J` icon, alter the typography or spelling of `THE JEEP CAFE`, or replace the emblem with AI-generated branding.

## Design System & Reusable Primitives

- **Colors**: Primary Background (`#100D0A`), Secondary Background (`#21170F`), Dark Brown (`#332319`), Gold Accent (`#C9A66B`), Light Gold (`#E3C58F`), Warm Cream (`#F2EDE4`)
- **Typography**: Headings in **Cormorant Garamond**, Body in **DM Sans**
- **Tokens**: `src/styles/index.css` (`@theme`) and `src/data/designTokens.js`
- **Components**: `BrandLogo`, `Navbar`, `HeroSection`, `OurStorySection`, `MenuSection`, `GallerySection`, `GalleryLightbox` (lazy-loaded), `ContactSection`, `Footer`, `Badge`, `Button`, `Card`, `Container`, `Divider`, `OptimizedImage`, `SectionHeading` (exported from `src/components/index.js`)

## Asset Categories

| Category | Location | Contents |
| --- | --- | --- |
| Branding & Signboard | `public/images/branding/` | Close-up and exterior shots of the official `THE JEEP cafe` signboard |
| Restaurant & Exterior | `public/images/restaurant/` | Side building circular Jeep grille sign, pastry/takeaway counter, printed main menu photo |
| Interior & Dining Spaces | `public/images/interior/` | Forest-view balcony terrace, indoor terrace wall logo, A-frame glass lounge, main dining hall & staircase, evening lighting |
| Food & Beverages | `public/images/food/` | Chicken fried rice, Nasi Goreng, seafood & mixed fried rice, devilled meat & chicken, crispy calamari, chop suey plate, lime & watermelon coolers |
| Menu Reference Screenshots | `src/assets/menu-screenshots/` | Four Google Maps menu screenshots covering Starter, Soup, Noodles, and Glass Noodles (LKR pricing) |

## Deployment (Vercel)

- Configured via `vercel.json` (`framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`, SPA rewrites, immutable `/assets/` cache headers, and security headers).
- No environment variables or API keys are required for the static build.
- Before final production SEO submission: replace `YOUR_PRODUCTION_DOMAIN` in `index.html` (uncomment `<link rel="canonical">`), `public/robots.txt`, and `public/sitemap.xml` with your live Vercel or custom domain.

## Scripts

```bash
npm run dev      # Start Vite development server
npm run build    # Build production bundle into dist/
npm run lint     # Run Oxlint checks
npm run preview  # Preview production build locally
```
