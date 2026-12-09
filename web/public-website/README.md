# PassDrive UK — Public Website

The public-facing website for **PassDrive UK – Driving School Management System**, styled with a British heritage aesthetic (British racing green `#0E4D47`, gold `#D4AF37`, and warm cream `#FAF8F2`).

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **Routing & SEO:** `react-router-dom` v7, `react-helmet-async`, schema.org `DrivingSchool` JSON-LD, `robots.txt`, `sitemap.xml`
- **Forms & Validation:** `react-hook-form`, `zod`, `@hookform/resolvers`
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` CSS-first `@theme` config)
- **Motion & Component Sources:**
  - `motion/react` (Framer Motion)
  - **shadcn/ui** (`button`, `accordion`, `sheet`)
  - **Magic UI** (`shimmer-button`, `number-ticker`, `marquee`, `animated-gradient-text`, `border-beam`, `blur-fade`)
  - **Aceternity UI** (`spotlight`, `card-hover-effect`)
  - **React Bits** (`BlurText`)
  - **Lucide React** icons
- **Quality & CI:** ESLint 10, Prettier, Vitest + React Testing Library, Husky + `lint-staged`, GitHub Actions (`.github/workflows/public-website-ci.yml`)

## Pages & Routes

| Route          | Page             | Purpose                                                                    |
| -------------- | ---------------- | -------------------------------------------------------------------------- |
| `/`            | Home             | Hero + postcode checker, Features, Stats, About, Testimonials, FAQ, CTA    |
| `/lessons`     | Lessons & Prices | Manual, Automatic, Intensive, Pass Plus, Refresher GBP placeholder pricing |
| `/instructors` | Instructors      | DVSA Approved Driving Instructor (ADI) placeholder profiles                |
| `/areas`       | Areas Covered    | Regional coverage cards + interactive outward-code postcode checker        |
| `/about`       | About PassDrive  | Heritage story & key performance statistics                                |
| `/contact`     | Contact          | Validated contact form, map placeholder, and UK opening hours              |
| `/book`        | Book a Lesson    | Validated booking enquiry form with honeypot & GDPR consent                |
| `/privacy`     | Privacy Policy   | UK GDPR placeholder policy (flagged for legal review)                      |
| `/cookies`     | Cookie Policy    | PECR / UK cookie usage notice                                              |
| `*`            | Custom 404       | Branded fallback route                                                     |

## Environment Variables

Copy `.env.example` to `.env` inside `web/public-website`:

```bash
cp .env.example .env
```

| Variable             | Example / Default           | Purpose                                                     |
| -------------------- | --------------------------- | ----------------------------------------------------------- |
| `VITE_API_URL`       | `http://localhost:8000/api` | Base URL for Django REST Framework endpoints                |
| `VITE_CONTACT_PHONE` | `+447700900192`             | E.164 phone number used by floating Call & WhatsApp buttons |

## Getting Started

```bash
cd web/public-website
npm install
npm run dev
```

Open `http://localhost:5173`. During local development, `/api/*` requests are proxied to `http://localhost:8000`.

## Available Scripts

- `npm run dev` — Start Vite development server (`http://localhost:5173`)
- `npm run build` — Run `tsc -b` type-checking and build production assets to `dist/`
- `npm run preview` — Serve the production `dist/` bundle locally
- `npm run lint` — Run ESLint across all TypeScript/TSX files
- `npm test` — Run Vitest unit & component tests (`jsdom`)
- `npm run format` — Format all files with Prettier
- `npm run format:check` — Verify formatting without modifying files
- `npm run prepare` — Install local Husky Git pre-commit hook (`lint-staged`)

## Folder Structure

```text
src/
├── __tests__/         # Vitest tests (postcode, BookingForm, Navbar)
├── components/
│   ├── forms/         # BookingForm, ContactForm
│   ├── layout/        # Navbar, Footer, PageBanner, ScrollToTop
│   ├── sections/      # Hero, Features, Stats, About, Testimonials, FAQ, CTA
│   ├── shared/        # PostcodeChecker, CookieConsentBanner, FloatingContactButtons, SeoHead
│   └── ui/            # shadcn/ui, Magic UI, Aceternity UI, and React Bits primitives
├── data/
│   ├── areas.ts       # UK outward postcode coverage & lookup helper
│   ├── catalog.ts     # Placeholder GBP lesson tariffs, ADIs, and opening hours
│   └── content.ts     # Centralised homepage copy & placeholder testimonials
├── hooks/
│   └── useScrolled.ts
├── lib/
│   ├── api.ts         # Django fetch wrapper (CSRF token + credentials: "include")
│   ├── postcode.ts    # Pure UK postcode regex & outward-code extractor
│   ├── utils.ts       # cn() helper
│   └── validation.ts  # Zod schemas for Booking & Contact forms
├── pages/             # Route-level page components (secondary routes lazy-loaded)
└── test/
    └── setup.ts
```

## Customising Theme Colours

All design tokens live in the CSS-first `@theme` block in `src/index.css`:

```css
@theme {
  --color-racing-green: #0e4d47;
  --color-racing-green-dark: #0a3833;
  --color-racing-green-light: #1a6b63;
  --color-gold: #d4af37;
  --color-gold-light: #e8c964;
  --color-gold-dark: #b8962e;
  --color-cream: #faf8f2;
  --font-heading: "Playfair Display", serif;
  --font-body: "Inter", sans-serif;
}
```

## Django Backend Integration

When running the Django API at `http://localhost:8000`, configure `django-cors-headers` in `settings.py`:

```python
CORS_ALLOWED_ORIGINS = ["http://localhost:5173"]
CSRF_TRUSTED_ORIGINS = ["http://localhost:5173"]
CORS_ALLOW_CREDENTIALS = True
```
