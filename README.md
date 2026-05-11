# ManiHam — B2B Wholesale Landing Page

A professional B2B landing page for ManiHam, built to attract wholesale distributors and brand partners. Designed to communicate operational credibility, trustworthiness, and long-term growth vision.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (included with Node.js)

### Install & Run

```bash
# 1. Navigate to the project directory
cd "/Users/manilapanda/Documents/Landing Page"

# 2. Install dependencies
npm install

# 3. Start the development server




```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other Commands

```bash
npm run build    # Build for production
npm run start    # Run the production build locally
npm run lint     # Run ESLint
```

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org/) | 14 | React framework with App Router |
| [TypeScript](https://www.typescriptlang.org/) | 5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | 3.4 | Utility-first styling |
| [Lucide React](https://lucide.dev/) | 0.395 | Icon library |
| [@tailwindcss/forms](https://github.com/tailwindlabs/tailwindcss-forms) | 0.5 | Form element base styles |

---

## Project Architecture

```
/
├── app/                        # Next.js App Router root
│   ├── layout.tsx              # Root layout — fonts, metadata, <html> wrapper
│   ├── page.tsx                # Homepage — assembles all section components
│   └── globals.css             # Tailwind directives + custom utilities
│
├── components/                 # One file per page section
│   ├── Navbar.tsx              # Sticky nav — transparent → glass on scroll
│   ├── Hero.tsx                # Full-viewport hero with CTAs
│   ├── StatsBar.tsx            # 4-stat trust signal band
│   ├── About.tsx               # Mission, pillars, positioning statement
│   ├── Categories.tsx          # Product category cards with status badges
│   ├── WhyUs.tsx               # 6 feature cards (dark invert on hover)
│   ├── HowWeWork.tsx           # 3-step supplier process
│   ├── Trust.tsx               # Compliance/credibility cards + quote block
│   ├── Roadmap.tsx             # 4-phase growth roadmap with status states
│   ├── SupplierForm.tsx        # Lead capture form with success state
│   └── Footer.tsx              # 4-column B2B footer
│
├── hooks/
│   └── useInView.ts            # IntersectionObserver hook for scroll animations
│
├── tailwind.config.ts          # Custom color tokens (navy, gold) + content paths
├── next.config.ts              # Next.js config
├── tsconfig.json               # TypeScript config with @/* path alias
├── postcss.config.mjs          # PostCSS config for Tailwind
└── package.json
```

### Design System

**Custom color tokens** defined in `tailwind.config.ts`:

```
navy-500  #2E4D6E       gold-300  #F5DC70
navy-600  #243B55       gold-400  #E8C030
navy-700  #1A2F4A       gold-500  #D4AF37  ← primary accent
navy-800  #132237       gold-600  #B89020
navy-900  #0D1B2A  ←── primary dark
navy-950  #060D17
```

**Custom CSS utilities** defined in `app/globals.css`:

- `.text-gradient-gold` — gold gradient text (used in hero headline)
- `.bg-grid-pattern` — subtle white grid overlay (hero background)
- `.bg-dot-pattern` — subtle dot grid (dark sections)
- `.section-label` — uppercase gold label above section headings

**Typography:** Inter (loaded via `next/font/google` with `--font-inter` CSS variable, referenced in `tailwind.config.ts` under `fontFamily.sans`).

### Scroll Animations

`hooks/useInView.ts` wraps the browser's `IntersectionObserver` API. Each section component calls it and applies a Tailwind transition when the element enters the viewport:

```tsx
const { ref, isInView } = useInView()

<div
  ref={ref}
  className={`transition-all duration-700 ${
    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
  }`}
>
```

The observer disconnects after the first trigger so the animation only fires once per section.

### Client vs Server Components

Next.js App Router defaults to **Server Components**. Components are only marked `'use client'` when they need browser APIs or React hooks:

| Component | Type | Reason |
|---|---|---|
| `Navbar` | Client | `useState`, `useEffect` for scroll detection |
| `About`, `Categories`, `WhyUs`, `HowWeWork`, `Trust`, `Roadmap` | Client | `useInView` hook |
| `SupplierForm` | Client | `useState` for form state + `useInView` |
| `Hero`, `StatsBar`, `Footer` | Server | Pure JSX, no browser APIs needed |
| `app/page.tsx` | Server | Assembles components, no interactivity |

---

## Key Files to Customize

| File | What to Update |
|---|---|
| `app/layout.tsx` | Site title, description, Open Graph URL once you have a domain |
| `components/Footer.tsx` | Real contact email (`partnerships@maniham.com`) |
| `components/SupplierForm.tsx` | Wire up form submission (see below) |
| `components/StatsBar.tsx` | Update stats as the business grows |
| `components/Roadmap.tsx` | Adjust phase titles and timelines |

### Wiring Up the Contact Form

`SupplierForm.tsx` currently simulates submission with a `setTimeout`. Replace it with your preferred service:

**Option A — Resend (recommended)**
```bash
npm install resend
```
Create `app/api/contact/route.ts` and call it from `handleSubmit`.

**Option B — Formspree**
```tsx
// In handleSubmit, replace the setTimeout with:
await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form),
})
```

**Option C — Nodemailer via API route**
Use `app/api/contact/route.ts` with Nodemailer and your SMTP credentials stored in `.env.local`.

---

## Deployment

The fastest path is [Vercel](https://vercel.com) (built by the Next.js team — zero config):

```bash
npm install -g vercel
vercel
```

For other platforms (Netlify, AWS, etc.), run `npm run build` first and point the host at the `.next` output directory.
