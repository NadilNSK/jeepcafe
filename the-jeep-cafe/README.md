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
│   │   └── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   └── menu-screenshots/  # Google Maps menu screenshots (Starter, Soup, Noodles, Glass Noodles)
│   ├── components/        # Reusable UI components
│   ├── data/              # Structured menu, gallery, and venue data
│   ├── hooks/             # Custom React hooks
│   ├── pages/             # Route-level page components
│   ├── styles/            # Global & Tailwind CSS stylesheets
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Original Branding Rule

The actual physical shop-front signboard is the official brand identity of **THE JEEP CAFE**.

- **Primary close-up signboard image**: `media_1797006771785_13b78b58.jpg` (stored in `public/images/branding/shopfront-signboard-closeup.jpg`)
- **Unclipped full exterior signboard images**: `media_1797006771788_109392ce.jpg` (stored in `public/images/branding/shopfront-signboard-exterior.jpg`) and `unnamed (3).jpg` (stored in `public/images/branding/shopfront-signboard-front-angle.jpg`)
- **Visual identity**:
  - Top emblem: Off-white/cream 7-slot Jeep front grille silhouette with round headlamps and indicator cutouts.
  - Primary wordmark: Bold uppercase serif **`THE JEEP`** in off-white/cream.
  - Secondary wordmark: Flowing cursive script **`cafe`** beneath `THE JEEP`, flanked by horizontal cream accent bars, mounted on dark charcoal corrugated metal cladding.
- **Strict guidelines**: Never invent a replacement logo, create a generic `J` icon, alter the typography or spelling of `THE JEEP CAFE`, or replace the emblem with AI-generated branding.

## Asset Categories

| Category | Location | Contents |
| --- | --- | --- |
| Branding & Signboard | `public/images/branding/` | Close-up and exterior shots of the official `THE JEEP cafe` signboard |
| Restaurant & Exterior | `public/images/restaurant/` | Side building circular Jeep grille sign, pastry/takeaway counter, printed main menu photo |
| Interior & Dining Spaces | `public/images/interior/` | Forest-view balcony terrace, indoor terrace wall logo, A-frame glass lounge, main dining hall & staircase, evening lighting |
| Food & Beverages | `public/images/food/` | Chicken fried rice, Nasi Goreng, seafood & mixed fried rice, devilled meat & chicken, crispy calamari, chop suey plate, lime & watermelon coolers |
| Menu Reference Screenshots | `src/assets/menu-screenshots/` | Four Google Maps menu screenshots covering Starter, Soup, Noodles, and Glass Noodles (LKR pricing) |

## Scripts

```bash
npm run dev      # Start Vite development server
npm run build    # Build production bundle into dist/
npm run lint     # Run Oxlint checks
npm run preview  # Preview production build locally
```
