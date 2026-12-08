# PassDrive UK — Public Website

The public-facing marketing website for **PassDrive UK – Driving School Management System**, styled with a British heritage aesthetic (British racing green `#0E4D47`, gold `#D4AF37`, and warm cream `#FAF8F2`).

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` CSS-first `@theme` config)
- **Motion & UI Libraries:**
  - `motion/react` (Framer Motion)
  - **shadcn/ui** (`button`, `accordion`, `sheet`)
  - **Magic UI** (`shimmer-button`, `number-ticker`, `marquee`, `animated-gradient-text`, `border-beam`, `blur-fade`)
  - **Aceternity UI** (`spotlight`, `card-hover-effect`)
  - **React Bits** (`BlurText`)
  - **Lucide React** icons
- **Tooling:** ESLint 10, Prettier, TypeScript

## Getting Started

1. Copy the environment file:

   ```bash
   cp .env.example .env
   ```

2. Install dependencies and start the development server:

   ```bash
   npm install
   npm run dev
   ```

3. Open `http://localhost:5173`. API requests to `/api/*` are proxied to `http://localhost:8000` (Django REST Framework backend).

## Available Scripts

- `npm run dev` — Start Vite dev server
- `npm run build` — Type-check with `tsc -b` and create production bundle in `dist/`
- `npm run preview` — Preview production build locally
- `npm run lint` — Run ESLint across all TypeScript/TSX files
- `npm run format` — Format files with Prettier
- `npm run format:check` — Verify Prettier formatting

## Folder Structure

```text
src/
├── components/
│   ├── layout/      # Sticky Navbar (with mobile Sheet) & Footer
│   ├── sections/    # Hero, Features, Stats, About, Testimonials, FAQ, CTA
│   └── ui/          # shadcn/ui, Magic UI, Aceternity UI, and React Bits primitives
├── data/
│   └── content.ts   # Centralised UK English copy & placeholder content
├── hooks/
│   └── useScrolled.ts
├── lib/
│   ├── api.ts       # Django-ready fetch wrapper (CSRF cookie + credentials: "include")
│   └── utils.ts     # cn() Tailwind class merge helper
└── pages/
    └── Home.tsx     # Lazy-loads below-the-fold sections via React.lazy + Suspense
```

## Customising Theme Colours

All design tokens live in the CSS-first `@theme` block in `src/index.css`:

```css
@theme {
  --color-racing-green: #0E4D47;
  --color-racing-green-dark: #0A3833;
  --color-racing-green-light: #1A6B63;
  --color-gold: #D4AF37;
  --color-gold-light: #E8C964;
  --color-gold-dark: #B8962E;
  --color-cream: #FAF8F2;
  --font-heading: "Playfair Display", serif;
  --font-body: "Inter", sans-serif;
}
```

## Django Backend Integration

When running the Django API at `http://localhost:8000`, ensure `django-cors-headers` is configured in `settings.py`:

```python
CORS_ALLOWED_ORIGINS = ["http://localhost:5173"]
CSRF_TRUSTED_ORIGINS = ["http://localhost:5173"]
CORS_ALLOW_CREDENTIALS = True
```
